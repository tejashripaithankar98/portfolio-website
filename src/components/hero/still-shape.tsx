/** Still version of the 3D scene: first paint, reduced motion and no WebGL. */
export function StillShape() {
  return (
    <svg viewBox="0 0 300 300" className="size-full">
      <defs>
        <pattern
          id="still-dots"
          width="7"
          height="7"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(32)"
        >
          <circle cx="2" cy="2" r="1.3" className="fill-accent" />
          <circle cx="5.5" cy="5.2" r="1" className="fill-accent" />
        </pattern>
      </defs>
      <path
        d="M96 92 43 150 96 208M204 92 257 150 204 208M170 74 130 226"
        fill="none"
        stroke="url(#still-dots)"
        strokeWidth="21"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
