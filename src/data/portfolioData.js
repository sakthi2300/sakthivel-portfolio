export const personalInfo = {
  name: "Sakthivel S M ",
  title: "AI Engineer | Full Stack Developer",
  subtitle:
    "Building intelligent AI solutions and scalable full-stack applications with modern technologies.",
  about:
    "I build full-stack applications with Java, Spring Boot, Angular and React. My work includes REST APIs, real-time messaging, role-based access and interactive dashboards.",
  email: "sakthivelsm2312@gmail.com",
  phone: "+91-6383794174",
  location: "Madurai, Tamil Nadu",
  resumeUrl: "/Sakthivel-SM-Resume.pdf",
};

export const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Experience", href: "#experience" },
];

export const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/sakthivel-s-m-7a3367277/",
    icon: "linkedin",
  },
  {
    label: "GitHub",
    href: "https://github.com/sakthi2300",
    icon: "github",
  },
  {
    label: "LeetCode",
    href: "https://leetcode.com/u/Sol4HBf0W8/",
    icon: "leetcode",
  },
];

export const stats = [
  { value: 3, suffix: "+", label: "Projects", icon: "folder" },
  { value: 1, suffix: "", label: "Internship", icon: "briefcase" },
  { value: null, text: "AI + Full Stack", label: "Expertise", icon: "brain" },
  { value: 10, suffix: "+", label: "Technologies", icon: "code" },
];

export const skillCategories = [
  {
    title: "Programming",
    skills: ["Java", "Python", "JavaScript", "TypeScript"],
  },
  { title: "Frontend", skills: ["Angular", "React", "RxJS", "Bootstrap", "HTML", "CSS"] },
  { title: "Backend & APIs", skills: ["Spring Boot", "Node.js", "Express", "REST APIs", "WebSocket"] },
  { title: "Databases", skills: ["MySQL", "MongoDB", "Spring Data JPA", "Hibernate"] },
  { title: "Engineering", skills: ["OOP", "Data structures and algorithms", "JWT authentication", "API integration"] },
  { title: "Cloud & tools", skills: ["AWS", "Docker", "Git", "GitHub", "Postman", "VS Code"] },
];

export const projects = [
  {
    id: 1,
    title: "CareConnect",
    subtitle: "Emergency Healthcare Staffing Platform",
    tech: ["Java", "Spring Boot", "Angular", "MySQL", "WebSocket"],
    description: "Hospitals can reach nearby doctors and nurses when they need urgent shift coverage.",
    features: ["Location-based staffing requests", "Real-time notifications and chat"],
    github: "https://github.com/sakthi2300/CareConnect",
  },
  {
    id: 2,
    title: "HobbyHub",
    subtitle: "Social Community Platform",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    description: "People new to a city can discover local hobby groups and sports communities.",
    features: ["Search by location and activity", "Create a community group"],
    image: "/hobbyhub.jpeg",
    github: "https://github.com/sakthi2300/HobbyHub",
  },
  {
    id: 3,
    title: "Director Story Showcase",
    subtitle: "Creative Networking Platform",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    description: "Directors can share scripts and story ideas with producers looking for creative collaborators.",
    features: ["Director profiles and story uploads", "Producer feedback through likes and comments"],
    github: "https://github.com/sakthi2300/Director_Story_Showcase",
  },
];

export const experiences = [
  {
    role: "Full Stack Developer Intern",
    company: "Cryscol Solution",
    period: "Nov 2025 – Feb 2026",
    highlights: [
      "Developed and maintained Angular applications using TypeScript and RxJS.",
      "Built reusable components, dynamic forms and data tables with Handsontable.",
      "Created interactive dashboards with Highcharts and debugged UI and API issues.",
    ],
  },
];

export const education = {
  degree: "B.Tech Information Technology",
  institution: "Sri Shakthi Institute of Engineering and Technology, Coimbatore",
  period: "2022 – 2026",
  cgpa: "7.04",
};
