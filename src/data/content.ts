// Edit this file with your real information — everything on the site is sourced from here.

export const profile = {
  name: "Eugene Mahaso",
  firstName: "Eugene",
  role: "Full-stack Developer / Designer",
  tagline: "i design and develop things",
  email: "eugenemahaso@gmail.com",
  birthTimestamp: 946684800, // update to your own DOB unix timestamp, or remove usage in About.tsx
};

export const socials = [
  { label: "LinkedIn", handle: "in/your-handle", href: "https://linkedin.com/in/your-handle" },
  { label: "Twitter / X", handle: "@yourhandle", href: "https://x.com/yourhandle" },
  { label: "GitHub", handle: "github.com/yourhandle", href: "https://github.com/yourhandle" },
  { label: "Dribbble", handle: "yourhandle", href: "https://dribbble.com/yourhandle" },
  { label: "Email", handle: "eugenemahaso@gmail.com", href: "mailto:eugenemahaso@gmail.com" },
];

export type Project = {
  id: string;
  title: string;
  number: string;
  description: string;
  tags: string[];
  href: string;
};

export const workProjects: Project[] = [
  {
    id: "project-one",
    title: "Project One",
    number: "00",
    description: "A short description of this project and the problem it solved.",
    tags: ["Next.js", "TypeScript"],
    href: "#",
  },
  {
    id: "project-two",
    title: "Project Two",
    number: "01",
    description: "A short description of this project and the problem it solved.",
    tags: ["React", "Node.js"],
    href: "#",
  },
  {
    id: "project-three",
    title: "Project Three",
    number: "02",
    description: "A short description of this project and the problem it solved.",
    tags: ["Vue", "Tailwind"],
    href: "#",
  },
  {
    id: "project-four",
    title: "Project Four",
    number: "03",
    description: "A short description of this project and the problem it solved.",
    tags: ["Mobile", "React Native"],
    href: "#",
  },
  {
    id: "project-five",
    title: "Project Five",
    number: "04",
    description: "A short description of this project and the problem it solved.",
    tags: ["Design", "UX/UI"],
    href: "#",
  },
  {
    id: "project-six",
    title: "Project Six",
    number: "05",
    description: "A short description of this project and the problem it solved.",
    tags: ["API", "PostgreSQL"],
    href: "#",
  },
];

export type LabItem = {
  title: string;
  category: string;
  href: string;
};

export const labItems: LabItem[] = [
  { title: "Experiment One", category: "Codepen", href: "#" },
  { title: "Experiment Two", category: "Codepen", href: "#" },
  { title: "Open Source Utility", category: "Random", href: "#" },
  { title: "Mini Game", category: "Random", href: "#" },
  { title: "Old Portfolio v1", category: "Archive", href: "#" },
  { title: "Old Portfolio v2", category: "Archive", href: "#" },
];

export const workExperience = [
  { period: "2024-now", role: "Full-stack Developer at Your Company" },
  { period: "2022-2024", role: "Software Engineer at Previous Company" },
  { period: "2020-2022", role: "Junior Developer at First Company" },
];

export const education = [
  { period: "2018-2022", detail: "Your University — Bachelor's Degree, Computer Science" },
];

export const skills = [
  "HTML/CSS/JS",
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Tailwind CSS",
  "PostgreSQL",
  "MongoDB",
  "Docker",
  "GraphQL",
  "REST APIs",
  "Git",
  "AWS",
  "Figma",
  "Jest",
  "CI/CD",
];
