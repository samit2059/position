export interface PortfolioProject {
  title: string;
  description: string;
  tags: string[];
  link: string;
  isInternal?: boolean;
}

export interface PortfolioEducation {
  institution: string;
  period: string;
  details: string;
}

export interface PortfolioSocial {
  label: string;
  href: string;
}

export const portfolioData = {
  about: {
    name: "Samit Shrestha",
    role: "CSIT Student & Full-Stack Developer",
    location: "Bhaktapur, Nepal",
    summary:
      "I'm Samit Shrestha, a CSIT student and developer interested in building modern web applications, thoughtful interfaces, and scalable backend systems.",
  },
  skills: [
    {
      category: "Languages",
      items: ["HTML", "CSS", "JavaScript", "TypeScript", "C", "C++"],
    },
    {
      category: "Frontend & UI",
      items: [
        "ReactJS",
        "NextJS",
        "Tailwind CSS",
        "shadcn/ui",
        "Framer Motion",
        "Bootstrap",
      ],
    },
    {
      category: "Backend & Databases",
      items: ["NodeJS", "ExpressJS", "MongoDB", "Firebase", "REST APIs"],
    },
    {
      category: "Tools & Workflow",
      items: ["Git", "GitHub", "Figma", "Postman", "VS Code"],
    },
  ],
  projects: [
    {
      title: "Travel Discovery",
      description:
        "Geo-fenced travel platform with real-time map integration and dynamic destination cards.",
      tags: ["Next.js", "Firebase", "Leaflet"],
      link: "https://travel.kritishsainju.com.np/",
    },
    {
      title: "Vibe Couture",
      description:
        "An experimental 3D product showcase using Three.js to solve spatial awareness issues in online fashion retail.",
      tags: ["Three.js", "React", "React Spring"],
      link: "https://vibecouture.web.app/",
    },
    {
      title: "I-Space Store",
      description:
        "MERN e-commerce architecture with multi-level RBAC (Admin/Super Admin), CRUD, and JWT-based identity management.",
      tags: ["React", "Node.js", "MongoDB", "Express"],
      link: "https://github.com/samit2059/iNoteBook",
    },
    {
      title: "Hult Prize Hub",
      description:
        "The global entrepreneurship center for Samriddhi College, showcasing winners, mentors, and local impact.",
      tags: ["React", "Framer Motion", "Postman"],
      link: "https://hultprizeatsamriddhi.web.app/",
    },
    {
      title: "Eventra System",
      description:
        "End-to-end event management featuring ticketing, organizer dashboards, and real-time attendee tracking.",
      tags: ["Bootstrap", "JS", "Firebase"],
      link: "https://eventsme-me.web.app/",
    },
    {
      title: "Elite Portfolio",
      description:
        "The portfolio experience you are browsing now — built for performance and clean visual craft.",
      tags: ["TypeScript", "Tailwind", "Vite"],
      link: "/",
      isInternal: true,
    },
  ] as PortfolioProject[],
  education: [
    {
      institution: "Samriddhi College",
      period: "Present (2082-12-10)",
      details: "Focused on Computer Science and Information Technology (CSIT).",
    },
    {
      institution: "Khwopa Secondary School",
      period: "2080-02-01",
      details: "Completed with honors in Mathematics and Physics (GPA: 3.59).",
    },
    {
      institution: "Jaycees Secondary School",
      period: "2078-01-05",
      details: "Obtained excellence results in various subjects (GPA: 3.50).",
    },
  ] as PortfolioEducation[],
  contact: {
    email: "shresthasamit40@gmail.com",
    location: "Bhaktapur, Nepal",
    github: "https://github.com/samit2059",
    linkedin: "https://www.linkedin.com/in/samit-shrestha-539a0126a/",
    facebook: "https://www.facebook.com/samit.shrestha.735/",
  },
  socials: [
    { label: "GitHub", href: "https://github.com/samit2059" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/samit-shrestha-539a0126a/",
    },
    { label: "Facebook", href: "https://www.facebook.com/samit.shrestha.735/" },
  ] as PortfolioSocial[],
};

