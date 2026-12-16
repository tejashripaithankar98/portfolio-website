/**
 * All the text on the site lives here. Edit this file to change content;
 * no component needs to change. (The sample content inside the project demos
 * is in demo-samples.ts.)
 *
 * In experience `summary` and `bullets`, wrap words in **double asterisks**
 * to make them bold.
 */

export type DemoName = "stream" | "calls" | "languages" | "map" | "charts";

/** Each step has an icon of the same name in about.tsx. */
export type StepName = "api" | "build" | "test" | "release";

export type Step = { name: StepName; title: string; text: string };

export type SkillGroup = { title: string; items: string[] };

export type Job = {
  company: string;
  /** A file in public/, with its real size in pixels. */
  logo?: { src: string; width: number; height: number };
  role: string;
  period: string;
  location: string;
  summary?: string;
  bullets: string[];
};

export type Project = {
  name: string;
  kind: string;
  problem: string;
  role: string;
  stack: string[];
  /** Which small illustration the card shows. */
  demo: DemoName;
};

export const profile = {
  name: "Tejashri Paithankar",
  title: "Frontend Engineer | React · Next.js · TypeScript",
  role: "Frontend Engineer",
  intro:
    "I build production React and Next.js apps, from AI interfaces that stream answers live to dashboards that fit every role.",
  location: "Pune, India",
  email: "tejashri.paithankar98@gmail.com",
  resumePath: "/Tejashri_Paithankar_Resume.pdf",
  links: {
    github: "https://github.com/tejashripaithankar98",
    linkedin: "https://www.linkedin.com/in/tejashri-paithankar1998",
  },

  seo: {
    title: "Tejashri Paithankar | Frontend Engineer (React, Next.js, TypeScript)",
    description:
      "Frontend engineer in Pune, India with 4+ years building production React, Next.js and TypeScript apps, including Gen AI products for ed-tech and call centers.",
  },

  about: {
    heading: "About",
    intro:
      "I'm a frontend engineer with 4+ years of experience building production-grade enterprise SaaS applications with React, Next.js and TypeScript. My work includes two Gen AI products, an AI tutoring LMS and an AI call center, as well as e-commerce, incident management and loan management platforms.",
    process: {
      label: "How I work",
      steps: [
        {
          name: "api",
          title: "Agree the API",
          text: "I define API contracts with backend teams.",
        },
        {
          name: "build",
          title: "Build the UI",
          text: "React, Next.js and TypeScript.",
        },
        {
          name: "test",
          title: "Test it",
          text: "I write automated tests, with help from Claude Code.",
        },
        {
          name: "release",
          title: "Release it",
          text: "I see each feature through to release.",
        },
      ] satisfies Step[] as Step[],
    },
    facts: [
      { value: "~83%", label: "faster first AI response in AI Faculty" },
      { value: "180+", label: "test files on the AI Faculty project" },
      { value: "50+", label: "REST APIs integrated at 5D Solutions" },
    ],
  },

  skills: {
    heading: "Skills",
    groups: [
      {
        title: "Core",
        items: [
          "React.js",
          "Next.js (App & Pages Router)",
          "SSR, SSG, ISR",
          "TypeScript",
          "JavaScript (ES6+)",
          "HTML5",
          "CSS3",
        ],
      },
      {
        title: "State & Data",
        items: [
          "TanStack Query",
          "Redux Toolkit",
          "RTK Query",
          "Axios",
          "React Hook Form",
          "Formik",
          "Yup",
        ],
      },
      {
        title: "UI & Styling",
        items: [
          "Tailwind CSS",
          "shadcn/ui (Radix UI)",
          "Material UI",
          "Ant Design",
          "React-Bootstrap",
          "Reactstrap",
          "SCSS",
        ],
      },
      {
        title: "Testing",
        items: [
          "Vitest",
          "Playwright",
          "Jest",
          "Accessibility (ARIA)",
          "Performance optimization",
        ],
      },
      {
        title: "Visualization",
        items: [
          "Recharts",
          "ApexCharts",
          "React Flow",
          "Mermaid",
          "KaTeX",
          "React Leaflet",
        ],
      },
      { title: "i18n", items: ["i18next", "Right-to-left layouts"] },
      {
        title: "Build Tools",
        items: [
          "Vite",
          "Webpack",
          "Git",
          "Jira",
          "Postman",
          "Agile/Scrum",
          "Claude Code",
        ],
      },
      {
        title: "Deployment & Hosting",
        items: ["AWS Amplify", "Vercel", "Netlify"],
      },
      { title: "Backend (basic)", items: ["Python", "FastAPI"] },
      {
        title: "Also worked with",
        items: ["Angular", "PrimeNG", "jQuery", "AJAX", "Power BI"],
      },
    ] satisfies SkillGroup[] as SkillGroup[],
  },

  experience: {
    heading: "Experience",
    jobs: [
      {
        company: "Vsynergize AI",
        logo: { src: "/company-logos/vsynergize.png", width: 250, height: 81 },
        role: "Software Engineer",
        period: "01/2026 – Present",
        location: "Pune",
        bullets: [
          "Built **~40% of the frontend** for **AI Faculty**, an LMS for **6 user roles**, on an accelerated timeline with **180+ test files** (Vitest, React Testing Library, Playwright); presented the live demo that helped win a major education client.",
          "Implemented **SSE streaming** for AI Faculty's AI responses, cutting time-to-first-response by **~83%** (from ~60s to ~10s); rendered Markdown with KaTeX math, Mermaid diagrams and React Flow mind maps.",
          "Contributed to **Gen AI agent features** in AI Faculty: built the agent-response UI, refined prompts and wired it to APIs.",
          "Built core UI modules and the campaign dashboard for **100+ automated campaigns** handling **~1,000 calls per day** in **AngelTel**, an AI-powered call-center SaaS, including CSV upload with validation and preview, real-time call status tracking and data export.",
          "Designed **role-based access control (RBAC)** for AngelTel with a typed permission map, enforcing access at module, action and content level across **6 user roles**, including admin-defined custom roles.",
        ],
      },
      {
        company: "5D Solutions India Pvt. Ltd.",
        logo: { src: "/company-logos/5d-solutions.svg", width: 72, height: 67 },
        role: "Software Engineer",
        period: "07/2022 – 12/2025",
        location: "Pune",
        summary:
          "Launched **5+ production-grade React and Next.js** (App & Pages Router) applications across 5 domains: task management, e-commerce, incident, loan and waste management, completing **20+ Agile sprints** on 3 long-running projects.",
        bullets: [
          "Partnered with backend engineers to define API contracts and streamline data flow, improving end-to-end application performance by **30%**.",
          "Bootstrapped **2 projects** from scratch (repo, folder structure, build scripts, component architecture), cutting setup time by **2 days**.",
          "Integrated **50+ REST APIs** with **RTK Query and React Query**: caching, mutations and centralized error handling, reducing redundant API calls and page load times.",
          "Built **5 complex multi-tab forms** of up to **9 tabs** each, with conditional logic to show, hide, enable or disable fields and sections, using React Hook Form, Formik and Yup.",
          "Built incident geolocation with **React Leaflet** for a national emergency-reporting app, used by citizens to report fires, disasters and abuse cases.",
          "Built role-based KPI dashboards with **ApexCharts** for a task-management SaaS across **3 user levels**: owners, managers and employees.",
          "Built an **e-commerce SaaS platform** as part of a 3-member frontend team, with multilingual UI in **English, French and Arabic**, including **right-to-left (RTL)** layouts with i18next; presented live demos of the platform.",
          "Shipped responsive UIs across **5 component libraries** (MUI, shadcn/ui, Ant Design, React-Bootstrap, Reactstrap).",
        ],
      },
      {
        company: "Cummins India Pvt. Ltd.",
        logo: { src: "/company-logos/cummins.svg", width: 950, height: 960 },
        role: "Automation Developer",
        period: "02/2019 – 07/2019",
        location: "Pune",
        bullets: [
          "Developed **6 client-specific VBA automation projects** for Excel and Office workflows, building macros and UserForm interfaces that reduced data-entry errors and saved manual effort equal to **19% of a full-time role**.",
        ],
      },
    ] satisfies Job[] as Job[],
  },

  projects: {
    heading: "Projects",
    items: [
      {
        name: "AI Faculty",
        kind: "Gen AI learning management system",
        problem:
          "Learners waited about 60 seconds before an AI answer started to appear.",
        role: "Built ~40% of the frontend and added SSE streaming, so the first response arrives in about 10 seconds (~83% faster). Also built the agent-response UI, with math, diagrams and mind maps.",
        stack: [
          "React",
          "TypeScript",
          "SSE",
          "KaTeX",
          "Mermaid",
          "React Flow",
          "Vitest",
          "Playwright",
        ],
        demo: "stream",
      },
      {
        name: "AngelTel",
        kind: "AI-powered call-center SaaS",
        problem:
          "Teams running 100+ automated campaigns need to launch them, follow calls live and control who can do what.",
        role: "Built core UI modules and the campaign dashboard, including CSV upload with preview and real-time call status. Designed role-based access control across 6 user roles.",
        stack: ["React", "TypeScript", "RBAC", "Real-time status", "CSV import"],
        demo: "calls",
      },
      {
        name: "Multilingual e-commerce",
        kind: "E-commerce SaaS platform",
        problem:
          "One storefront had to work in English, French and Arabic, including right-to-left reading.",
        role: "Built the platform in a 3-member frontend team, with translated UI and RTL layouts, and presented live demos.",
        stack: ["React", "i18next", "RTL"],
        demo: "languages",
      },
      {
        name: "Emergency reporting",
        kind: "National incident-reporting app",
        problem:
          "Citizens reporting fires, disasters or abuse need to show where it is happening.",
        role: "Built the incident geolocation that places each report on a map.",
        stack: ["React", "React Leaflet", "Geolocation"],
        demo: "map",
      },
      {
        name: "Task-management KPIs",
        kind: "Dashboards for a task-management SaaS",
        problem:
          "Owners, managers and employees each need a different view of the same work.",
        role: "Built role-based KPI dashboards for all 3 user levels.",
        stack: ["React", "ApexCharts", "Role-based views"],
        demo: "charts",
      },
    ] satisfies Project[] as Project[],
  },

  education: {
    heading: "Education & Awards",
    degrees: [
      {
        degree: "M.Sc. Computer Science",
        school: "Savitribai Phule Pune University",
        result: "77.72%",
        period: "2018 – 2020",
      },
      {
        degree: "B.Sc. Computer Science",
        school: "Savitribai Phule Pune University",
        result: "76.17%",
        period: "2015 – 2018",
      },
    ],
    // The first award gets the large card.
    awards: [
      { name: "Hall of Fame", when: "Q1 2025", by: "5D Solutions India Pvt. Ltd." },
      {
        name: "Stand Out Performer",
        when: "Jan 2024",
        by: "5D Solutions India Pvt. Ltd.",
      },
      {
        name: "Stand Out Performer",
        when: "Apr 2023",
        by: "5D Solutions India Pvt. Ltd.",
      },
    ],
  },

  contact: {
    heading: "Get in touch",
    intro: "Hiring for a frontend role, or have a project in mind? Email me.",
    // Visitors pick a reply. `subject` is filled in on the email they send.
    chat: {
      greeting: "Hi, I'm Tejashri.",
      question: "What brings you here?",
      replies: [
        {
          label: "I'm hiring",
          answer:
            "That's great! Email me about the role, and take a look at my resume.",
          subject: "Frontend role",
        },
        {
          label: "I have a project",
          answer:
            "I'd like to hear about it. Send me a short note on what you want to build.",
          subject: "Project idea",
        },
        {
          label: "Just saying hi",
          answer: "Hi! My inbox is open, or find me on LinkedIn.",
          subject: "Hello",
        },
      ],
    },
  },
};

export const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];
