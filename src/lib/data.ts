export const siteConfig = {
  name: "Anvar Isametdinov",
  logo: "AI.",
  location: "Tashkent, Uzbekistan",
  age: 17,
  email: "isametdinovanvar409@gmail.com",
  role: "AI & Machine Learning Student",
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const socialLinks = [
  { label: "GitHub", href: "https://github.com/", icon: "github" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/anvarbek-isametdinov-903252410/",
    icon: "linkedin",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/glynt1x/",
    icon: "instagram",
  },
  { label: "Telegram", href: "https://t.me/", icon: "telegram" },
] as const;

export const aboutFocus = [
  "Artificial Intelligence",
  "Machine Learning",
  "Software Engineering",
  "Research",
];

export const experience = [
  {
    title: "Founder & CEO",
    org: "Step to Lyceum",
    period: "2024 — Present",
    description:
      "Founded and run Step to Lyceum, a platform providing mock exams that help students prepare for lyceum admission tests.",
    tags: ["Leadership", "EdTech"],
  },
  {
    title: "Student",
    org: "School No. 279",
    period: "2013 — Present",
    description:
      "Completing secondary education with a focus on mathematics, computer science, and the physical sciences.",
    tags: ["Academics", "Mathematics"],
  },
  {
    title: "IT Leader",
    org: "Student Government",
    period: "2023 — Present",
    description:
      "Leading the technology division of the student government, managing digital infrastructure and internal tools for student initiatives.",
    tags: ["Leadership", "Web Dev"],
  },
  {
    title: "MUN Delegate",
    org: "Model United Nations",
    period: "2022 — Present",
    description:
      "Representing countries in simulated UN committees, developing research, negotiation, and public speaking skills.",
    tags: ["Diplomacy", "Public Speaking"],
  },
  {
    title: "AI / ML Projects",
    org: "Independent Research",
    period: "2023 — Present",
    description:
      "Building and experimenting with machine learning models, from tutoring systems to network optimization tools.",
    tags: ["PyTorch", "Research"],
  },
  {
    title: "Internship",
    org: "Innovation Hub Uzbekistan",
    period: "2024 — Present",
    description:
      "Contributing to technology initiatives supporting the growth of the local startup and innovation ecosystem.",
    tags: ["Startups", "Innovation"],
  },
] as const;

export const projects = [
  {
    title: "AI SAT Tutor",
    description:
      "An adaptive tutoring platform that uses machine learning to personalize SAT prep, tracking weak topics and generating targeted practice questions in real time.",
    tech: ["Python", "PyTorch", "Next.js", "TypeScript"],
    github: "https://github.com/",
    demo: "https://example.com/",
  },
  {
    title: "Ping Optimizer",
    description:
      "A network optimization tool that analyzes routing paths and latency patterns to recommend faster, more stable connections for gamers and remote workers.",
    tech: ["Python", "Networking", "C++"],
    github: "https://github.com/",
    demo: "https://example.com/",
  },
  {
    title: "Innovation Hub Uzbekistan",
    description:
      "A platform connecting young innovators, mentors, and startups across Uzbekistan, built to accelerate the local entrepreneurship ecosystem.",
    tech: ["Next.js", "Tailwind", "PostgreSQL"],
    github: "https://github.com/",
    demo: "https://example.com/",
  },
  {
    title: "ML Research Projects",
    description:
      "A collection of applied machine learning experiments exploring computer vision, NLP, and optimization techniques on real-world datasets.",
    tech: ["Python", "TensorFlow", "Scikit-learn"],
    github: "https://github.com/",
    demo: "https://example.com/",
  },
  {
    title: "Future Startup Ideas",
    description:
      "An evolving lab of early-stage product concepts at the intersection of AI, education, and infrastructure — validated through rapid prototyping.",
    tech: ["Product", "AI", "Strategy"],
    github: "https://github.com/",
    demo: "https://example.com/",
  },
] as const;

export const skillGroups = [
  {
    category: "Programming",
    skills: ["Python", "JavaScript", "TypeScript", "C++", "SQL"],
  },
  {
    category: "AI",
    skills: ["PyTorch", "TensorFlow", "Scikit-learn"],
  },
  {
    category: "Web",
    skills: ["Next.js", "React", "Tailwind"],
  },
  {
    category: "Tools",
    skills: ["Git", "Docker", "Linux", "Figma"],
  },
] as const;

export const achievements = [
  { value: 17, suffix: "", label: "Years Old" },
  { value: 2, suffix: "", label: "Projects" },
  { value: null, suffix: "", label: "AI Enthusiast" },
  { value: 2, suffix: "", label: "MUN Conferences" },
  { value: null, suffix: "", label: "Future Researcher" },
] as const;

export const dreamUniversities = [
  { name: "MIT", full: "Massachusetts Institute of Technology" },
  { name: "Stanford", full: "Stanford University" },
  { name: "CMU", full: "Carnegie Mellon University" },
  { name: "Caltech", full: "California Institute of Technology" },
] as const;
