// Edit this file with your real information — everything on the site is sourced from here.

export const profile = {
  name: "Eugene Mahaso",
  firstName: "Eugene",
  role: "Web developer| Designer | Upcoming Software Engineer",
  tagline: "i Design and Develop...",
  email: "eugenemahaso@gmail.com",
  location:"Nottingham / Remote",
  birthTimestamp: 946684800, // update to your own DOB unix timestamp, or remove usage in About.tsx
};

export const socials = [
  { label: "LinkedIn", handle: "in/eugenemahaso", href: "https://linkedin.com/in/eugenemahaso" },
  { label: "Twitter / X", handle: "@yourhandle", href: "https://x.com/yourhandle" },
  { label: "GitHub", handle: "github.com/eugnx", href: "https://github.com/eugnx" },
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
    title: "Solar-Bright",
    number: "00",
    description: "Renewable sources of energy that are eco friendly.",
    tags: ["Next.js", "TypeScript",],
    href: "https://solarbrighttech.netlify.app/",
  },
  {
    id: "project-two",
    title: "Student productivity platform",
    number: "01",
    description: "A short description of this project and the problem it solved.",
    tags: ["React", "Node.js"],
    href: "#",
  },
  {
    id: "project-three",
    title: "ToDoList API with JWT Auth",
    number: "02",
    description: "A short description of this project and the problem it solved.",
    tags: ["Next.js", "Java Springboot", "MySql", "JWT Auth"],
    href: "https://jwt-todo-fullstack.vercel.app/",
  },
  /** 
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
  */
];

export type LabItem = {
  title: string;
  category: string;
  href: string;
};

export const labItems: LabItem[] = [
  { title: "Experiment One", category: "Codepen", href: "#" },
  { title: "Experiment Two", category: "Codepen", href: "#" },
  { title: "WordQuest", category: "Game", href: "https://github.com/eugnx/Wordquest.git" },
  { title: "Sudoku", category: "Game", href: "https://github.com/eugnx/Sudoku_Project_2026.git" },
  { title: "Old Portfolio v1", category: "Archive", href: "https://eugenemahasov1.netlify.app/" },
  { title: "NewPortfolio v2", category: "Archive", href: "https://eugenemahaso.netlify.app/" },
];

export const workExperience = [
  { period: "2023-now", role: "Freelance Designer and Web Developer" },
 
];

export const education = [
  { period: "2018-2022", detail: "Hilbright Science College - O levels & A leves" },
  { period: "2023-2025", detail: "Programming online courses" },
  { period: "2026-now", detail: "Nottingham Trent University- Bsc(Hons) Computer Science" },
];

export const skills = [
  "HTML/CSS/JS",
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Tailwind CSS",
  "Python",
  "Java",
  "C++",
  "PostgreSQL",
  "MongoDB",
  "MySQL",
  "REST APIs",
  "Git",
  "Figma",
  
  
];
