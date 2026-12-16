import {
  BufferAttribute,
  BufferGeometry,
  Color,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  WebGLRenderer,
} from "three";

const SECONDS_PER_SHAPE = 4;
const MORPH_STARTS = 2.2;
const CAMERA_DISTANCE = 8.5;
const FIELD_OF_VIEW = 38;

type Draw = (context: CanvasRenderingContext2D) => void;

const strokeLine = (
  context: CanvasRenderingContext2D,
  points: [x: number, y: number][],
) => {
  context.beginPath();
  for (const [x, y] of points) context.lineTo(x, y);
  context.stroke();
};

// Drawn on a 300 x 300 canvas; the dots fill whatever is painted.
const codeBrackets: Draw = (context) => {
  context.lineWidth = 24;
  strokeLine(context, [[90, 85], [30, 150], [90, 215]]);
  strokeLine(context, [[210, 85], [270, 150], [210, 215]]);
  strokeLine(context, [[172, 65], [128, 235]]);
};

const chatBubble: Draw = (context) => {
  context.lineWidth = 15;
  context.beginPath();
  context.roundRect(35, 55, 230, 150, 34);
  context.stroke();
  strokeLine(context, [[90, 206], [84, 254], [138, 208]]);
  for (const x of [100, 150, 200]) {
    context.beginPath();
    context.arc(x, 130, 15, 0, Math.PI * 2);
    context.fill();
  }
};

const barChart: Draw = (context) => {
  [70, 110, 90, 150, 190].forEach((height, i) =>
    context.fillRect(38 + i * 48, 245 - height, 32, height),
  );
  context.fillRect(28, 256, 246, 8);
};

/** Scatters dots over the painted area, with a little depth. */
function fromDrawing(draw: Draw, count: number) {
  const size = 300;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const context = canvas.getContext("2d", { willReadFrequently: true })!;
  context.lineCap = context.lineJoin = "round";
  context.fillStyle = context.strokeStyle = "#000";
  draw(context);
  const { data } = context.getImageData(0, 0, size, size);
  const painted: number[] = [];
  for (let i = 0; i < size * size; i++) {
    if (data[i * 4 + 3] > 120) painted.push(i);
  }
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const pixel = painted[Math.floor(Math.random() * painted.length)];
    positions[i * 3] = ((pixel % size) - size / 2) / 58;
    positions[i * 3 + 1] = (size / 2 - Math.floor(pixel / size)) / 58;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 0.5;
  }
  return positions;
}

function globe(count: number) {
  const positions = new Float32Array(count * 3);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (2 * (i + 0.5)) / count;
    const ring = Math.sqrt(1 - y * y);
    positions[i * 3] = Math.cos(golden * i) * ring * 2.1;
    positions[i * 3 + 1] = y * 2.1;
    positions[i * 3 + 2] = Math.sin(golden * i) * ring * 2.1;
  }
  return positions;
}

// The morph runs on the graphics card, so each frame costs the main thread only
// a few numbers.
const vertexShader = /* glsl */ `
  attribute vec3 target;
  attribute float seed;
  uniform float time;
  uniform float morph;
  uniform float dotSize;

  void main() {
    float m = smoothstep(0.0, 1.0, clamp((morph - seed * 0.3) / 0.7, 0.0, 1.0));
    vec3 drift = sin(vec3(0.0, 2.1, 4.2) + seed * 40.0);
    vec3 p = mix(position, target, m) + drift * sin(m * 3.14159) * 0.8;
    p += 0.02 * sin(time * 1.5 + seed * 60.0);

    vec4 view = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * view;
    gl_PointSize = dotSize * (0.75 + seed * 0.5) / -view.z;
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 color;

  void main() {
    float edge = length(gl_PointCoord - 0.5);
    float alpha = 1.0 - smoothstep(0.38, 0.5, edge);
    if (alpha < 0.05) discard;
    gl_FragColor = vec4(color, alpha);
    #include <colorspace_fragment>
  }
`;

/**
 * One cloud of dots that re-forms as code, a chat, a chart and a globe.
 * Returns a function that stops the scene and frees its resources. Throws when WebGL is unavailable.
 */
export function createDotScene(host: HTMLElement, onContextLost: () => void) {
  // Phones and tablets get fewer, larger dots and a lower resolution.
  const small = window.matchMedia("(max-width: 1023px)").matches;
  const count = small ? 1500 : 2800;
  const dotDiameter = small ? 0.072 : 0.062;

  const renderer = new WebGLRenderer({
    alpha: true,
    antialias: false,
    powerPreference: "low-power",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.5 : 2));
  renderer.domElement.style.display = "block";
  host.append(renderer.domElement);

  const scene = new Scene();
  const camera = new PerspectiveCamera(FIELD_OF_VIEW, 1, 0.1, 30);
  camera.position.z = CAMERA_DISTANCE;

  const shapes = [
    fromDrawing(codeBrackets, count),
    fromDrawing(chatBubble, count),
    fromDrawing(barChart, count),
    globe(count),
  ];
  const from = new BufferAttribute(new Float32Array(shapes[0]), 3);
  const to = new BufferAttribute(new Float32Array(shapes[1]), 3);
  const seeds = Float32Array.from({ length: count }, Math.random);
  const geometry = new BufferGeometry()
    .setAttribute("position", from)
    .setAttribute("target", to)
    .setAttribute("seed", new BufferAttribute(seeds, 1));

  const uniforms = {
    time: { value: 0 },
    morph: { value: 0 },
    dotSize: { value: 1 },
    color: { value: new Color() },
  };
  const material = new ShaderMaterial({
    uniforms,
    vertexShader,
    fragmentShader,
    transparent: true,
    depthWrite: false,
  });
  const dots = new Points(geometry, material);
  dots.frustumCulled = false;
  scene.add(dots);

  const readTheme = () =>
    uniforms.color.value.set(
      getComputedStyle(document.documentElement)
        .getPropertyValue("--accent")
        .trim(),
    );
  readTheme();
  const themeObserver = new MutationObserver(readTheme);
  themeObserver.observe(document.documentElement, {
    attributeFilter: ["class"],
  });

  // Lean gently toward the mouse; touch screens just get the slow turn.
  const pointer = { x: 0, y: 0 };
  const onPointerMove = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
  };
  window.addEventListener("pointermove", onPointerMove, { passive: true });

  let shape = 0;
  let time = 0;
  let last = 0;

  function frame(now: number) {
    // Cap the step so returning to the tab doesn't make the scene jump.
    const delta = last ? Math.min((now - last) / 1000, 0.05) : 0;
    last = now;
    time += delta;

    const current = Math.floor(time / SECONDS_PER_SHAPE);
    if (current !== shape) {
      shape = current;
      from.copyArray(shapes[shape % shapes.length]).needsUpdate = true;
      to.copyArray(shapes[(shape + 1) % shapes.length]).needsUpdate = true;
    }
    uniforms.time.value = time;
    uniforms.morph.value = Math.max(
      0,
      ((time % SECONDS_PER_SHAPE) - MORPH_STARTS) /
        (SECONDS_PER_SHAPE - MORPH_STARTS),
    );

    const ease = 1 - Math.exp(-delta * 3);
    const turn = Math.sin(time * 0.4) * 0.25 + pointer.x * 0.4;
    dots.rotation.y += (turn - dots.rotation.y) * ease;
    dots.rotation.x += (pointer.y * 0.2 - dots.rotation.x) * ease;
    renderer.render(scene, camera);
  }

  const resizeObserver = new ResizeObserver(() => {
    const { clientWidth: width, clientHeight: height } = host;
    if (!width || !height) return;
    renderer.setSize(width, height);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    uniforms.dotSize.value = dotDiameter * renderer.domElement.height * 0.5;
    renderer.render(scene, camera);
  });
  resizeObserver.observe(host);

  // Only render while visible. Browsers already pause hidden tabs.
  const visibility = new IntersectionObserver(([entry]) => {
    last = 0;
    renderer.setAnimationLoop(entry.isIntersecting ? frame : null);
  });
  visibility.observe(host);

  renderer.domElement.addEventListener("webglcontextlost", onContextLost);

  return () => {
    renderer.domElement.removeEventListener("webglcontextlost", onContextLost);
    window.removeEventListener("pointermove", onPointerMove);
    renderer.setAnimationLoop(null);
    visibility.disconnect();
    resizeObserver.disconnect();
    themeObserver.disconnect();
    geometry.dispose();
    material.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  };
}
