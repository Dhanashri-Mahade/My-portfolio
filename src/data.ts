import photo from "./assets/images/dhanashri.webp";

export const profile = {
  name: "Dhanashri Mahade",
  firstName: "Dhanashri",
  role: "Software Developer",
  company: "SiliconMount Tech Services",
  location: "Maharashtra, India",
  email: "dhanashrimahade@gmail.com",
  mobile: "9923044396",
  mobileDisplay: "+91 99230 44396",
  linkedin: "https://www.linkedin.com/in/dhanashri-mahade/",
  instagram: "https://www.instagram.com/dm.root_/",
  instagramHandle: "@dm.root_",
  resumeUrl: "https://drive.google.com/file/d/1DDy2__qXXEMKlIgXDDoQs2sjq2azdW8Z/view?usp=sharing",
  resumeFileId: "1DDy2__qXXEMKlIgXDDoQs2sjq2azdW8Z",
  /** Set this to the live domain after deploy, without a trailing slash, so SEO tags can use full URLs. */
  siteUrl: "",
  whatsappMessage: "Hi Dhanashri, I found your portfolio and would like to talk.",
  photo,
  githubPersonal: "https://github.com/Dhanashri-Mahade",
  githubWork: "https://github.com/DM-Mahade",
  githubPersonalUser: "Dhanashri-Mahade",
  githubWorkUser: "DM-Mahade",
  experienceStart: "2024-12-01",
};

export function yearsOfExperience(from = profile.experienceStart) {
  const start = new Date(from);
  const now = new Date();
  const years = (now.getTime() - start.getTime()) / (1000 * 60 * 60 * 24 * 365.25);
  return Math.max(1, Math.floor(years));
}

export const currently = {
  title: "Software Developer",
  company: profile.company,
  building: "Production applications · Backend APIs · Deployment automation",
  exploring: "Distributed systems · System design · DevOps",
};

export const expertise = [
  {
    icon: "backend",
    title: "Backend Engineering",
    description:
      "Designing dependable APIs, database schemas, and backend services with a focus on clarity, security, and performance.",
    tags: ["FastAPI", "Flask", "Spring Boot", "REST APIs"],
  },
  {
    icon: "architecture",
    title: "System Architecture",
    description:
      "Building maintainable applications with thoughtful boundaries, modular design, and practical architecture.",
    tags: ["Microservices", "API Design", "MySQL"],
  },
  {
    icon: "devops",
    title: "DevOps & Linux",
    description:
      "Working across deployments, Linux servers, automation, and the operational details that keep software running.",
    tags: ["Docker", "Nginx", "Linux"],
  },
  {
    icon: "frontend",
    title: "Frontend Development",
    description:
      "Creating responsive, accessible interfaces that make complex products feel straightforward to use.",
    tags: ["React", "JavaScript", "CSS"],
  },
];

export type ProjectCategory = "Professional" | "Personal";

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  description: string;
  summary: string;
  tags: string[];
  visual: "proctor" | "assets" | "community";
  overview: string;
  problem: string;
  contribution: string[];
  architecture: string[];
  challenges: string;
  learnings: string;
};

export const projects: Project[] = [
  {
    slug: "ai-proctor-system",
    title: "AI Proctor System",
    category: "Professional",
    description:
      "An online examination platform focused on secure assessments, monitoring, and reliable backend services.",
    summary: "Secure online exams with monitoring, APIs, and production deployment.",
    tags: ["FastAPI", "React", "MySQL", "Docker"],
    visual: "proctor",
    overview:
      "An examination platform designed for remote assessments. The system supports exam setup, candidate sessions, monitoring events, and review workflows for invigilators.",
    problem:
      "Remote exams need a reliable way to run assessments, capture monitoring signals, and keep results trustworthy without slowing the candidate experience.",
    contribution: [
      "Designed backend APIs for exams, sessions, and review workflows",
      "Structured MySQL schemas for candidates, attempts, and monitoring events",
      "Supported Docker-based deployment and Linux server setup",
      "Collaborated on the React exam and dashboard interfaces",
    ],
    architecture: [
      "React exam and admin interfaces",
      "FastAPI backend services",
      "MySQL for exam, candidate, and event data",
      "Docker containers on a Linux server",
    ],
    challenges:
      "Keeping monitoring events consistent while exams are in progress required careful API design, idempotent writes, and clear session states.",
    learnings:
      "Production exam software depends as much on operational reliability as on features. Deployment, logging, and recovery paths matter from day one.",
  },
  {
    slug: "asset-management-system",
    title: "Asset Management System",
    category: "Professional",
    description:
      "A business application for organizing assets, streamlining workflows, and making operational information easier to manage.",
    summary: "Internal system for tracking assets, ownership, and day-to-day operations.",
    tags: ["Spring Boot", "React", "MySQL"],
    visual: "assets",
    overview:
      "A business application that helps teams register assets, track assignments, and keep operational records accurate across departments.",
    problem:
      "Asset information lived in scattered records, making it hard to know what existed, who held it, and what needed attention.",
    contribution: [
      "Built Spring Boot APIs for asset records and assignments",
      "Designed relational tables for assets, users, and history",
      "Implemented React screens for listing, filtering, and updates",
      "Helped keep deployments consistent across environments",
    ],
    architecture: [
      "React operations dashboard",
      "Spring Boot REST services",
      "MySQL for assets, assignments, and audit history",
      "Linux deployment with reverse proxy",
    ],
    challenges:
      "Asset history had to remain accurate even when records were reassigned, so status changes needed a clear audit trail rather than silent overwrites.",
    learnings:
      "Internal tools succeed when the data model matches how people actually work. Clear states and simple workflows reduce confusion more than extra screens.",
  },
  {
    slug: "community-platform",
    title: "Community Platform",
    category: "Personal",
    description:
      "A modern community application exploring thoughtful product experiences and scalable application architecture.",
    summary: "Personal project for posts, conversations, and a cleaner community experience.",
    tags: ["React", "REST APIs", "Java"],
    visual: "community",
    overview:
      "A personal experiment in community software: profiles, posts, and conversations shaped around a calm interface and a maintainable backend.",
    problem:
      "Many community apps feel noisy. This project explores a quieter product experience while still covering the core technical flows.",
    contribution: [
      "Designed the product flow and page structure",
      "Built REST APIs for posts, profiles, and interactions",
      "Created the React interface and responsive layouts",
      "Practiced modular architecture for future features",
    ],
    architecture: [
      "React client",
      "Java REST API",
      "Relational storage for users and posts",
      "Local and container-friendly setup",
    ],
    challenges:
      "Balancing a polished interface with a small, maintainable backend meant keeping features focused and the data model simple.",
    learnings:
      "Personal projects are a useful place to try architecture ideas without production pressure, then bring the better patterns into professional work.",
  },
];

export const journey = [
  {
    date: "2020 — 2023",
    title: "A foundation in computer engineering",
    description:
      "Started building a strong technical foundation through a diploma in Computer Engineering and a growing curiosity about software.",
  },
  {
    date: "2023 — 2025",
    title: "From learning to building",
    description:
      "Continued with a B.Tech in Computer Engineering while getting hands-on experience through real-world software projects.",
  },
  {
    date: "2024 — 2025",
    title: "First professional experience",
    description:
      "Joined SiliconMount Tech Services as an intern and began contributing to backend development, databases, and team workflows.",
  },
  {
    date: "2025 — NOW",
    title: "Growing as an engineer",
    description:
      "Progressed through software development roles, working across APIs, deployments, Linux, and production applications.",
  },
];

export const experience = [
  {
    title: "Senior Software Developer",
    company: "SiliconMount Tech Services",
    period: "Apr 2026 — Present",
    description:
      "Leading backend development for production applications, designing APIs and data structures, and contributing to architecture, deployments, and team practices.",
    points: [
      "Leading backend development for production applications.",
      "Designing APIs and database structures.",
      "Working with system architecture and microservices.",
      "Guiding junior developers and reviewing implementations.",
      "Managing deployments, CI/CD, and server operations.",
    ],
  },
  {
    title: "Junior Software Developer",
    company: "SiliconMount Tech Services",
    period: "Jun 2025 — Mar 2026",
    description:
      "Developed backend APIs with FastAPI and Spring Boot, designed database schemas, built frontend modules, and supported Docker-based deployments.",
    points: [
      "Developed backend APIs using FastAPI and Spring Boot.",
      "Designed database schemas and optimized SQL queries.",
      "Built frontend modules using React and Tailwind CSS.",
      "Worked on Docker-based deployment and Linux servers.",
    ],
  },
  {
    title: "Software Developer Intern",
    company: "SiliconMount Tech Services",
    period: "Dec 2024 — May 2025",
    description:
      "Contributed to real-world software projects and learned professional development workflows across backend engineering and databases.",
    points: [
      "Started working on real-world software projects.",
      "Learned professional development workflows.",
      "Contributed to backend development, debugging, and database operations.",
    ],
  },
];

export const education = [
  {
    period: "2023 — 2025",
    title: "Bachelor of Technology",
    detail: "Computer Engineering",
    school: "Dr. Babasaheb Ambedkar Technological University",
  },
  {
    period: "2020 — 2023",
    title: "Diploma",
    detail: "Computer Engineering",
    school: "Dr. Babasaheb Ambedkar Technological University",
  },
  {
    period: "Completed",
    title: "Secondary School",
    detail: "10th Standard",
    school: "New English School, Chandore",
  },
];

export const skillGroups = [
  {
    title: "Backend Engineering",
    icon: "backend",
    skills: ["FastAPI", "Flask", "Spring Boot", "Java", "Python", "PHP", "REST APIs", "JWT", "Microservices"],
  },
  {
    title: "Frontend Development",
    icon: "frontend",
    skills: ["React", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "WordPress", "Responsive UI"],
  },
  {
    title: "Databases & Data Design",
    icon: "database",
    skills: ["MySQL", "MongoDB", "SQL", "Schema Design", "Indexing", "Normalization"],
  },
  {
    title: "DevOps & Deployment",
    icon: "devops",
    skills: ["Docker", "GitHub Actions", "CI/CD", "Linux", "Nginx", "Caddy", "GCP", "SSL"],
  },
  {
    title: "Operations & Monitoring",
    icon: "monitoring",
    skills: ["Server Monitoring", "Log Management", "Automation", "Debugging"],
  },
  {
    title: "Tools & Collaboration",
    icon: "tools",
    skills: ["Git", "GitHub", "Postman", "Swagger", "Agile", "Documentation"],
  },
];

export const learning = [
  ["Distributed Systems", "Scalability, reliability, and communication patterns."],
  ["Backend Engineering", "Architecture, design patterns, and performance."],
  ["Linux & Infrastructure", "System administration and production operations."],
  ["DevOps & Cloud", "CI/CD, containers, and infrastructure automation."],
  ["Database Engineering", "Indexing, query performance, and data design."],
  ["PostgreSQL", "Learning relational design, queries, and how PostgreSQL compares with MySQL."],
];

export function skillAnchor(title: string) {
  return `skill-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
}

export type TestimonialKind = "coworker" | "client";

export type Testimonial = {
  name: string;
  role: string;
  context: string;
  kind: TestimonialKind;
  quote: string;
};

/**
 * Layout samples only. Replace these with real names, roles, and quotes before publishing.
 * Leave the array empty to hide the section.
 */
export const testimonials: Testimonial[] = [
  {
    name: "Sample coworker",
    role: "Software Developer",
    context: "SiliconMount Tech Services",
    kind: "coworker",
    quote: "Sample quote for layout. Replace this with what a coworker actually said about working with Dhanashri.",
  },
  {
    name: "Sample teammate",
    role: "Project lead",
    context: "SiliconMount Tech Services",
    kind: "coworker",
    quote: "Sample quote for layout. Replace this with feedback about collaboration, communication, or delivery.",
  },
  {
    name: "Sample client",
    role: "Client",
    context: "Project work",
    kind: "client",
    quote: "Sample quote for layout. Replace this with what a client said about the work delivered.",
  },
];

export const technologyCount = new Set(skillGroups.flatMap((group) => group.skills)).size;

export const navItems = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
  { to: "/contact", label: "Contact" },
] as const;
