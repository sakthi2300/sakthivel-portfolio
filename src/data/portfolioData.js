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
    skills: ["Java", "Python"],
  },
  { title: "Frontend", skills: ["Angular", "React", "RxJS", "Bootstrap", "HTML", "CSS", "JavaScript", "TypeScript"] },
  { title: "Backend & APIs", skills: ["Spring Boot", "Node.js", "Express", "REST APIs", "WebSocket"] },
  { title: "Databases", skills: ["MySQL", "MongoDB", "Spring Data JPA"] },
  { title: "Engineering", skills: ["OOP", "Data structures and algorithms", "JWT authentication", "API integration"] },
  { title: "Cloud & tools", skills: ["AWS", "Docker", "Git","CICD(Github action, jenkins)", "GitHub", "Postman", "VS Code"] },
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

// Leave unknown fields empty. Cards and dialogs only render confirmed details.
export const experiences = [
  {
    company: "Cryscol Solutions",
    role: "Full Stack Developer Intern",
    period: "Nov 2025 – Feb 2026",
    summary: "Built interactive tables and dashboards for a real-time company product.",
    overview: "I worked on the frontend of a real-time product, connecting Angular components to REST APIs so users could work with data in tables, forms and charts.",
    technologies: ["Angular", "TypeScript", "JavaScript", "RxJS", "Handsontable", "Highcharts", "REST APIs"],
    responsibilities: [
      "Developed and maintained Angular features in TypeScript, including reusable components and dynamic forms.",
      "Identified and fixed issues in the interface and API integrations to improve existing workflows.",
    ],
    features: [
      "Built and maintained interactive data tables with Handsontable.",
      "Created dashboard charts with Highcharts to visualize application data.",
    ],
    contributions: [
      "Integrated REST API responses into frontend components and used RxJS to handle asynchronous data updates.",
    ],
    skills: "I improved existing workflows by fixing interface and API issues. Building the tables and charts taught me how to trace asynchronous updates from a REST response to the data users see on screen.",
  },
  {
    company: "Quenoxa Global Technologies",
    role: "Full Stack Developer Intern",
    period: "Sep 2026 – Nov 2026",
    summary: "Built reusable React.js components and connected them to Express.js services through REST APIs.",
    overview: "I worked across the full web application, building interactive interfaces in React.js and developing backend services in Express.js.",
    technologies: ["React.js", "JavaScript", "Express.js", "Node.js", "REST APIs"],
    responsibilities: [
      "Developed frontend components and implemented application logic in Express.js.",
      "Debugged issues and refined existing application functionality.",
    ],
    features: [
      "Built reusable UI components for interactive React.js screens.",
    ],
    contributions: [
      "Connected the frontend to backend services using REST APIs to exchange data between application layers.",
    ],
    skills: "I gained hands-on experience following data between React.js components and Express.js services and debugging how the two layers worked together.",
  },
  {
    company: "Elevate Labs",
    role: "DevOps Intern",
    period: "Sep 2026 – Nov 2026",
    summary: "Worked on CI/CD pipelines with GitHub Actions and Jenkins, containerized applications with Docker and explored AWS deployments.",
    overview: "I worked on DevOps automation, containerization and cloud deployment. I explored how automated workflows bring application builds, integration and deployment together.",
    technologies: ["GitHub Actions", "Jenkins", "Docker", "AWS"],
    responsibilities: [
      "Worked on continuous integration and delivery (CI/CD) using GitHub Actions.",
      "Explored ways to improve development and delivery workflows through automated builds and deployments.",
    ],
    features: [
      "Explored and implemented Jenkins automation workflows.",
      "Packaged applications in Docker containers.",
    ],
    contributions: [
      "Worked with automated build and deployment pipelines and gained practical exposure to AWS infrastructure and cloud deployment.",
    ],
    skills: "I learned how CI/CD tools coordinate build and deployment steps and how containerized applications fit into cloud delivery workflows.",
  },
];

export const education = {
  degree: "B.Tech Information Technology",
  institution: "Sri Shakthi Institute of Engineering and Technology, Coimbatore",
  period: "2022 – 2026",
  cgpa: "7.04",
};
