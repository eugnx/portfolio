// Public portfolio content. Keep claims, statuses and links up to date here.
export const siteUrl = "https://eugenemahaso.vercel.app";
export const profile = {
  name: "Eugene Mahaso",
  firstName: "Eugene",
  role: "Computer Science undergraduate & full-stack developer",
  tagline: "I build software that solves real problems.",
  intro: "I enjoy connecting dependable Java backends with thoughtful web experiences. I'm looking for a software engineering placement where I can contribute, learn and build software that matters.",
  email: "eugenemahaso@gmail.com",
  location: "Nottingham, United Kingdom",
  availability: "Seeking a 2027 UK placement",
  cv: "/Eugene_Mahaso_CV.pdf",
};

export const socials = [
  { label: "GitHub", href: "https://github.com/eugnx" },
  { label: "LinkedIn", href: "https://linkedin.com/in/eugenemahaso" },
  { label: "Email", href: "mailto:eugenemahaso@gmail.com" },
];

export type Project = {
  id: string;
  title: string;
  category: string;
  status: "Live demo" | "Live website" | "Coursework" | "In development";
  description: string;
  tags: string[];
  problem: string;
  contribution: string;
  highlights: string[];
  architecture: string[];
  note: string;
  image?: string;
  imageAlt?: string;
  demo?: string;
  repository?: string;
};

export const workProjects: Project[] = [
  {
    id: "task-manager",
    title: "Task Manager",
    category: "Full-stack engineering",
    status: "Live demo",
    description: "A task management application with a Spring Boot REST API, JWT authentication and a responsive Next.js dashboard.",
    tags: ["Java", "Spring Boot", "Next.js", "MySQL", "JWT"],
    image: "/task-manager.webp",
    imageAlt: "Task Manager demo dashboard showing task counts and filters",
    demo: "https://jwt-todo-fullstack.vercel.app/",
    problem: "A task manager needs to separate each user's private tasks while keeping everyday actions like searching, completing and organising tasks straightforward.",
    contribution: "Built a REST API for user-specific tasks, JWT-based authentication and MySQL persistence; developed a Next.js dashboard with a demo mode for visitors.",
    highlights: ["JWT authentication and user-specific task operations", "REST endpoints and relational data persistence", "Task status filters, search and dashboard summaries", "Interactive demo without an API connection"],
    architecture: ["Next.js dashboard", "Spring Boot REST API / JWT", "MySQL database"],
    note: "The published frontend runs in demo mode. A configured Spring Boot backend is needed for authenticated, persistent task operations.",
  },
  {
    id: "cafe-finder",
    title: "Cafe Finder",
    category: "Backend & API integration",
    status: "In development",
    description: "A location search service that combines OpenStreetMap geocoding and nearby-place queries to help people discover cafés.",
    tags: ["Java", "Spring Boot", "Nominatim", "Overpass API"],
    problem: "Finding a café near an unfamiliar place should not require knowing its exact coordinates.",
    contribution: "Worked on Spring Boot integrations for geocoding place names through Nominatim and finding nearby cafés through Overpass.",
    highlights: ["Convert place names to geographic coordinates", "Query nearby cafés using OpenStreetMap data", "Keep external API integrations separate from the application"],
    architecture: ["Place search", "Nominatim geocoding", "Overpass nearby-place query"],
    note: "Backend work in progress. A public demo is not currently listed.",
  },
  {
    id: "danai-motors",
    title: "Danai Motors",
    category: "Commercial web development",
    status: "Live website",
    description: "A business-facing automotive website for discovering imported vehicles, rentals and customer enquiries.",
    tags: ["Web development", "Responsive UI", "Vehicle search"],
    image: "/danai-motors.webp",
    imageAlt: "Danai Motors live website with vehicle sales and rental navigation",
    demo: "https://www.danaimotors.com/",
    problem: "Customers need a clear way to explore vehicle options and find the appropriate sales, rental or import enquiry route.",
    contribution: "Worked on a customer-facing website for the automotive business, showcasing stock, rental services and contact journeys.",
    highlights: ["Vehicle browsing and search filters", "Separate purchase and rental journeys", "Mobile-friendly customer enquiries"],
    architecture: ["Vehicle discovery", "Stock and rental pages", "Customer enquiry"],
    note: "The live business website is available. No commercial impact or user-count claims are included.",
  },
  {
    id: "cityride-lite",
    title: "CityRide Lite",
    category: "Java application",
    status: "Coursework",
    description: "A transport fare engine that applies passenger discounts, time bands, travel zones and daily caps.",
    tags: ["Java", "OOP", "Collections", "Business logic"],
    repository: "https://github.com/eugnx/CityRide_lite",
    problem: "Public transport fares vary by passenger category, time and zones, while a daily cap limits the total charge.",
    contribution: "Implemented fare calculations, daily cap logic, journey filtering and summary reporting in a Java console application.",
    highlights: ["Passenger and zone-based fare calculations", "Daily fare caps and running totals", "Journey creation, removal and filtered summaries", "Input validation and separation of responsibilities"],
    architecture: ["Journey input", "Fare calculation and daily caps", "Journey summaries"],
    note: "University coursework; public source code is linked.",
  },
  {
    id: "opswatch",
    title: "OpsWatch",
    category: "Backend systems",
    status: "In development",
    description: "An API monitoring project exploring endpoint health checks, response times and service reliability.",
    tags: ["Java", "Spring Boot", "PostgreSQL"],
    problem: "Developers need visibility into the health and responsiveness of the services their applications depend on.",
    contribution: "Currently developing the backend and PostgreSQL configuration for an API monitoring platform.",
    highlights: ["Backend project setup and database configuration", "Planned endpoint health checks", "Planned response-time history and monitoring dashboard"],
    architecture: ["Endpoint configuration", "Planned health checks", "Planned monitoring history"],
    note: "In development. Monitoring features are planned rather than presented as completed.",
  },
  {
    id: "solarbright",
    title: "SolarBright",
    category: "Frontend development",
    status: "Live demo",
    description: "A responsive renewable-energy website concept with product, service and enquiry pages.",
    tags: ["Next.js", "TypeScript", "Responsive UI"],
    image: "/solarbright.webp",
    imageAlt: "SolarBright website showing the solar-energy hero and navigation",
    demo: "https://solarbrighttech.netlify.app/",
    problem: "Visitors need a simple way to understand different solar-energy solutions and explore products and services.",
    contribution: "Developed a multi-page website concept with a responsive interface and clear enquiry paths.",
    highlights: ["Product and service information", "Responsive page layouts", "Navigation and enquiry calls to action"],
    architecture: ["Landing page", "Products and services", "Enquiry"],
    note: "A demonstration website concept; example business details and testimonials are not treated as verified client results.",
  },
];

export const labItems = [
  { title: "WordQuest", category: "Python game", href: "https://github.com/eugnx/Wordquest" },
  { title: "Sudoku", category: "Java Swing desktop game", description: "Interactive Sudoku application with input validation and a Windows executable." },
  { title: "Portfolio v1", category: "Archive", href: "https://eugenemahasov1.netlify.app/" },
  { title: "Portfolio v2", category: "Archive", href: "https://eugenemahaso.netlify.app/" },
];

export const workExperience = [
  { period: "October 2026 – present", role: "Freelance Web Developer · Danai Motors", detail: "Developed the Danai Motors business website to showcase its services and support its online presence. Maintain and update the site, refining page layouts and content to improve the customer experience.", href: "https://www.danaimotors.com/" },
  { period: "2023 – present", role: "Freelance designer & web developer", detail: "Build and refine websites, translating business requirements into usable digital experiences." },
  { period: "Professional experience", role: "Motion7 · Harare", detail: "Collaborated with colleagues on client work, adapting to business requirements and communicating with team members." },
];

export const education = [
  { period: "September 2026 – present · Expected 2029", detail: "Nottingham Trent University — BSc (Hons) Computer Science", note: "Second-year undergraduate; databases, web development, data structures and algorithms." },
  { period: "January – June 2026", detail: "Nottingham Trent International College — International Year One in Computing", note: "Programming, software engineering, information systems, networking and mathematics." },
  { period: "Prior education", detail: "Hilbright Science College", note: "O Levels and A Levels." },
];

export const skillGroups = [
  { title: "Languages", skills: ["Java", "Python", "C++", "TypeScript", "JavaScript", "SQL"] },
  { title: "Backend & APIs", skills: ["Spring Boot", "REST APIs", "JWT", "Node.js"] },
  { title: "Frontend", skills: ["React", "Next.js", "Tailwind CSS", "HTML", "CSS"] },
  { title: "Databases", skills: ["MySQL", "PostgreSQL", "MongoDB"] },
  { title: "Developer tools", skills: ["Git", "GitHub", "Postman", "IntelliJ IDEA", "Figma", "Vercel"] },
];
