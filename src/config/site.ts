
// src/config/site.ts

export type SiteConfig = {
  personal: {
    name: string;
    title: string;
    description: string;
    location: string;
    email: string;
    url: string;
    githubUsername: string;
    availableForWork: boolean;
  };
  socials: {
    github: string;
    linkedin: string;
    twitter: string;
    email: string;
  };
  experience: Array<{
    role: string;
    company: string;
    location: string;
    period: string;
    type: "Full-time" | "Part-time" | "Contract" | "Internship" | "Freelance";
    description: string[];
    stack: string[];
  }>;
  navLinks: Array<{ name: string; href: string }>;
  techStack: string[];
  skills: Array<{
    category: string;
    items: string[];
  }>;
  projects: Array<{
    title: string;
    description: string;
    tags: string[];
    github: string;
    live: string;
    featured: boolean;
    thumbnail?: string;
  }>;
  education: Array<{
    degree: string;
    institution: string;
    location: string;
    period: string;
    description?: string;
  }>;
  testimonials: Array<{
    name: string;
    role: string;
    content: string;
    link?: string;
    featured?: false;
  }>;
};

export const siteConfig: SiteConfig = {
  personal: {
    name: "Ujjwal Dhakal",
    title: "Full Stack Developer",
    description: "Building modern web applications using JavaScript and Python. Curious about data and AI.",
    location: "Kathmandu, Nepal",
    email: "ujjwaldhakalofficial@gmail.com",
    url: "https://dhakalujjwal.com.np",
    githubUsername: "sprintandcode",
    availableForWork: true,
  },
  socials: {
    github: "https://github.com/sprintandcode",
    linkedin: "https://linkedin.com/in/ujjwal-dhakal",
    twitter: "https://twitter.com/sprintandcode",
    email: "mailto:ujjwaldhakalofficial@gmail.com",
  },
  navLinks: [
    { name: "Home", href: "/" },
    { name: "Projects", href: "/projects" },
    { name: "Contact", href: "/contact" },
  ],
  experience: [
  {
    role: "Full Stack Developer Intern",
    company: "Codebee Nepal Pvt. Ltd.",
    location: "Dhalku Marga, Kathmandu, Nepal",
    period: "Aug, 2025 – Feb, 2026",
    type: "Internship",
    description: [
    "Developed Point of Sale application using Next.js, Electron.js for frontend and Nest.js for backend.",
    "Contributed to feature development, bug fixes and code reviews in a dynamic development environment.",
    "Implemented unit testing to ensure code quality and reliability.",
    "Collaborated with cross-functional teams using Agile methodology and participated in daily standups and sprint planning.",
    "Utilized Jira for task tracking and project management, and Microsoft Teams for team communication.",
    ],
   stack: ["React", "TypeScript", "JavaScript", "Rest API"],
  },
  {
    role: "Front end Developer Intern",
    company: "Togglecorp Solutions",
    location: "Manbhawan, Lalitpur, Nepal",
    period: "Oct, 2023 – Jan, 2024",
    type: "Internship",
    description: [
    "Completed tasks and developed projects to get familiar using front-end development tools.",
    "Worked on a real world project using functional programming with reusable components in React maintaining predefined coding standards.",
    "Developed strong communication, problem solving and organizational skills.",
    "Involved in multiple workshops focusing on professional and social development.",
    ],
    stack: ["Next.js", "TypeScript", "NestJS", "PostgreSQL", "Electron.js", "Docker", "Rest API"],
  },
],
  education: [
  {
    degree: "Bachelor of Information Management (BIM)",
    institution: "Tribhuvan University",
    location: "Putalisadak, Kathmandu",
    period: "2019 – 2024",
    description: "Focused on web technologies, software engineering, business and management.",
  },
  {
    degree: "National Education Board (High School)",
    institution: "Nepal Mega College",
    location: "Babarmahal, Kathmandu",
    period: "2017 – 2019",
    description: "Focused on core sciences, computers and mathematics.",
  }],
  techStack: [
    "TypeScript",
    "JavaScript",
    "React",
    "Next.js",
    "Node.js",
    "NestJS",
    "Tailwind CSS",
    "PostgreSQL",
    "TypeORM",
    "Python",
    "Django",
    "FastAPI",
    "Rest API",
    "GraphQL",
    "Docker",
    "Vercel",
  ],
  skills: [
    {
      category: "Frontend",
      items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "JavaScript", "HTML", "CSS"],
    },
    {
      category: "Backend",
      items: ["Node.js", "NestJS", "FastAPI", "Django", "TypeORM"],
    },
    {
      category: "Database",
      items: ["PostgreSQL", "MongoDB", "SQLite"],
    },
    {
      category: "Development Tools",
      items: ["Vercel", "Bitbucket", "GitHub", "Docker"],
    },
  ],
  projects: [
    {
      title: "Manchester United Chants",
      description: "A modern, responsive portfolio built with Next.js, Tailwind CSS, and Sanity.io.",
      tags: ["Next.js", "Tailwind CSS", "Vite", "Vercel"],
      github: "https://github.com/UjjwalDhakal7/United-Chants",
      live: "https://manunitedchants.vercel.app/",
      featured: true,
      thumbnail: "/thumbnails/man-united.png",
    },
    {
      title: "Bugtracker",
      description: "A bug tracking application with CRUD functionality developed using React and TypeScript.",
      tags: ["React", "TypeScript", "Local Storage"],
      github: "https://github.com/UjjwalDhakal7/Bugtracker",
      live: "https://bugbusterrr.web.app/",
      featured: true,
      thumbnail: "/thumbnails/bug-tracker.png",
    },
    {
      title: "Web Scraping COVID-19 Data",
      description: "A filtered dataset of COVID-19 cases by country, scraped from the official WHO website during COVID cases surges.",
      tags: ["Python", "BeautifulSoup", "Plotly"],
      github: "https://github.com/UjjwalDhakal7/Python-Project",
      live: "https://github.com/UjjwalDhakal7/Python-Project/blob/master/corona.csv",
      featured: true,
      thumbnail: "/thumbnails/covid-scrap.png",
    },
  ],
  testimonials: [
    {
      name: "Jane Doe",
      role: "Product Manager, Acme Corp",
      content: "Ujjwal is a fantastic developer who delivers high-quality work on time. Highly recommended!",
      link: "https://acme.com",
      featured: false,
    },
    {
      name: "John Smith",
      role: "CTO, Tech Solutions",
      content: "Working with Ujjwal was a pleasure. His technical skills and communication are top-notch.",
      featured: false,
    },
    {
      name: "Emily Chen",
      role: "Lead Designer, Pixel Studio",
      content: "Ujjwal's attention to detail and design sense made our project a success!",
      link: "https://pixelstudio.com",
      featured: false,
    },
  ],
};
