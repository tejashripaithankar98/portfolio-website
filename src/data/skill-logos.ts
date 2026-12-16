export type SkillLogo = {
  /** Symbol id in public/skill-logos.svg. */
  id: string;
  /** Brand color per theme. Left out where it would be too faint to see. */
  light?: string;
  dark?: string;
};

/**
 * Logos for the Skills orbit, keyed by the skill's exact name in profile.ts.
 * A skill without a logo still appears in the list beside the orbit.
 */
export const skillLogos: Record<string, SkillLogo> = {
  "React.js": { id: "react-js", dark: "#61dafb" },
  "Next.js (App & Pages Router)": { id: "next-js" },
  "TypeScript": { id: "typescript", light: "#3178c6", dark: "#3178c6" },
  "JavaScript (ES6+)": { id: "javascript", dark: "#f7df1e" },
  "HTML5": { id: "html5", light: "#e34f26", dark: "#e34f26" },
  "CSS3": { id: "css3", light: "#663399" },
  "TanStack Query": { id: "tanstack-query", light: "#ff4154", dark: "#ff4154" },
  "Redux Toolkit": { id: "redux-toolkit", light: "#764abc", dark: "#764abc" },
  "Axios": { id: "axios", light: "#5a29e4" },
  "React Hook Form": { id: "react-hook-form", light: "#ec5990", dark: "#ec5990" },
  "Formik": { id: "formik", light: "#2563eb", dark: "#2563eb" },
  "Tailwind CSS": { id: "tailwind-css", light: "#06b6d4", dark: "#06b6d4" },
  "shadcn/ui (Radix UI)": { id: "shadcn-ui" },
  "Material UI": { id: "material-ui", light: "#007fff", dark: "#007fff" },
  "Ant Design": { id: "ant-design", light: "#0170fe", dark: "#0170fe" },
  "React-Bootstrap": { id: "react-bootstrap", dark: "#41e0fd" },
  "Reactstrap": { id: "reactstrap", light: "#7952b3", dark: "#7952b3" },
  "SCSS": { id: "scss", light: "#cc6699", dark: "#cc6699" },
  "Vitest": { id: "vitest", dark: "#00ff74" },
  "Jest": { id: "jest", light: "#c21325", dark: "#c21325" },
  "Mermaid": { id: "mermaid", light: "#ff3670", dark: "#ff3670" },
  "React Leaflet": { id: "react-leaflet", light: "#199900", dark: "#199900" },
  "i18next": { id: "i18next", light: "#26a69a", dark: "#26a69a" },
  "Vite": { id: "vite", light: "#9135ff", dark: "#9135ff" },
  "Webpack": { id: "webpack", dark: "#8dd6f9" },
  "Git": { id: "git", light: "#f03c2e", dark: "#f03c2e" },
  "Jira": { id: "jira", light: "#0052cc", dark: "#0052cc" },
  "Postman": { id: "postman", light: "#ff6c37", dark: "#ff6c37" },
  "Claude Code": { id: "claude-code", light: "#d97757", dark: "#d97757" },
  "Vercel": { id: "vercel" },
  "Netlify": { id: "netlify" },
  "Python": { id: "python", light: "#3776ab", dark: "#3776ab" },
  "FastAPI": { id: "fastapi", light: "#009688", dark: "#009688" },
  "Angular": { id: "angular" },
  "PrimeNG": { id: "primeng", light: "#dd0031", dark: "#dd0031" },
  "jQuery": { id: "jquery", light: "#0769ad", dark: "#0769ad" },
};
