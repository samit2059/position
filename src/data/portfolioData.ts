export type ProjectCategory =
  | "Full-Stack"
  | "Frontend & UI"
  | "Backend"
  | "ML & Data"
  | "Interactive / 3D";

export type ProjectCollaborationType =
  | "individual"
  | "collaborative"
  | "assignment";

export interface PortfolioProject {
  id: string;
  title: string;
  description: string;
  overview: string;
  category: ProjectCategory;
  technologies: string[];
  image?: string;
  liveUrl?: string;
  githubUrl?: string;
  isInternal?: boolean;
  collaborationType: ProjectCollaborationType;
  collaborationLabel: string;
  myContribution: string;
  problemSolved: string;
  keyFeatures: string[];
  technicalChallenges: string[];
  status: string;
  accentGradient?: string;
}

export interface PortfolioEducation {
  institution: string;
  period: string;
  details: string;
  status?: string;
}

export interface PortfolioSocial {
  label: string;
  href: string;
}

export interface PortfolioAbout {
  name: string;
  role: string;
  location: string;
  opportunityPreference: string;
  summary: string;
  primaryInterests: string[];
}

export interface PortfolioSkillGroup {
  category: string;
  items: string[];
}

export interface PortfolioContact {
  email: string;
  location: string;
  github: string;
  linkedin: string;
  facebook: string;
}

export interface PortfolioData {
  about: PortfolioAbout;
  skills: PortfolioSkillGroup[];
  projects: PortfolioProject[];
  education: PortfolioEducation[];
  contact: PortfolioContact;
  socials: PortfolioSocial[];
}

export const portfolioData: PortfolioData = {
  about: {
    name: "Samit Shrestha",
    role: "Frontend-Focused Developer with Full-Stack Capabilities",
    location: "Bhaktapur, Nepal",
    opportunityPreference: "Open to development internships",
    summary:
      "I'm Samit Shrestha, a CSIT student at Samriddhi College in Nepal, looking for development internships. My primary focus is building modern web interfaces with React, Next.js, and TypeScript, backed by practical experience in REST APIs, authentication, and database integration.",
    primaryInterests: ["React", "Next.js", "TypeScript", "Modern Web Development"],
  },
  skills: [
    {
      category: "Languages",
      items: ["HTML", "CSS", "JavaScript", "TypeScript", "C", "C++", "Python"],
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
      items: [
        "NodeJS",
        "ExpressJS",
        "PostgreSQL",
        "Prisma",
        "MongoDB",
        "Firebase",
        "REST APIs",
      ],
    },
    {
      category: "Tools & Data",
      items: [
        "Git",
        "GitHub",
        "Docker Compose",
        "Scikit-learn",
        "Streamlit",
        "Figma",
        "Postman",
      ],
    },
  ],
  projects: [
    {
      id: "sms-gateway",
      title: "Mini SMS Gateway",
      description:
        "Authenticated bulk SMS REST API with local mock providers (no real SMS delivery), transactional wallet charging, route failover, and automatic refunds.",
      overview:
        "A backend engineering assignment implementing an authenticated bulk SMS submission API. It validates Nepali mobile numbers, calculates GSM-7/Unicode SMS parts, charges a user wallet atomically, dispatches through prioritized mock providers, and refunds failed deliveries.",
      category: "Backend",
      technologies: [
        "Node.js",
        "TypeScript",
        "Express",
        "PostgreSQL",
        "Prisma",
        "JWT",
        "Zod",
        "Docker Compose",
      ],
      githubUrl: "https://github.com/samit2059/SMS_Gateway",
      collaborationType: "assignment",
      collaborationLabel: "Backend Assignment",
      myContribution:
        "Designed and implemented the complete REST API, Prisma/PostgreSQL schema, JWT authentication, SMS encoding/cost calculator, transactional wallet locking, mock provider failover dispatcher, and unit/concurrency tests.",
      problemSolved:
        "Simulates reliable bulk SMS routing with strict wallet balance integrity under concurrent requests without sending real carrier SMS.",
      keyFeatures: [
        "JWT register/login with one wallet per user",
        "Nepali mobile number validation & normalization (97/98 prefixes)",
        "GSM-7 and Unicode SMS part counting & cost calculation",
        "Transactional credit deduction with PostgreSQL row-level wallet locking",
        "Priority-ordered mock provider failover (ROUTE_A, ROUTE_B, ROUTE_C) and automatic refunds when all routes fail",
        "Paginated/filterable message logs and 24-hour route health scoring",
      ],
      technicalChallenges: [
        "Preventing wallet overspending under parallel requests using database transactions and row locks",
        "Separating post-commit mock provider dispatch from DB transactions so external work does not hold locks open",
      ],
      status: "Completed (Simulated Mock Providers)",
      accentGradient: "from-[#35006F]/35",
    },
    {
      id: "travel-discovery",
      title: "Travel Discovery",
      description:
        "Collaborative team project: geo-fenced travel platform featuring Next.js, Firebase, map integration, and dynamic destination cards.",
      overview:
        "A collaborative travel discovery web application built with Next.js, Firebase, and interactive Leaflet maps to help users browse destinations with location-aware context.",
      category: "Full-Stack",
      technologies: ["Next.js", "Firebase", "Leaflet"],
      image: "/travelApp.jpeg.png",
      liveUrl: "https://travel.kritishsainju.com.np/",
      collaborationType: "collaborative",
      collaborationLabel: "Team Project",
      myContribution:
        "Contributed as part of the development team across Next.js frontend UI components, Firebase data integration, and interactive map/destination card views.",
      problemSolved:
        "Centralizes destination discovery with interactive map context and structured destination cards instead of static travel lists.",
      keyFeatures: [
        "Interactive Leaflet map integration for spatial destination browsing",
        "Dynamic destination cards backed by Firebase data",
        "Responsive Next.js page structure for mobile and desktop browsing",
      ],
      technicalChallenges: [
        "Coordinating client-side map rendering cleanly within Next.js",
        "Synchronizing map state with destination card views across team modules",
      ],
      status: "Deployed (Team Project)",
      accentGradient: "from-[#35006F]/30",
    },
    {
      id: "eventra-system",
      title: "Eventra System",
      description:
        "Collaborative team project: end-to-end event management featuring ticketing, organizer dashboards, and attendee tracking.",
      overview:
        "A collaborative event management platform designed to streamline event creation, ticketing, organizer workflows, and attendee tracking in one web interface.",
      category: "Full-Stack",
      technologies: ["Bootstrap", "JS", "Firebase"],
      image: "/eventra.jpeg.png",
      liveUrl: "https://eventsme-me.web.app/",
      collaborationType: "collaborative",
      collaborationLabel: "Team Project",
      myContribution:
        "Collaborated within the project team on frontend interface implementation, event listing/ticketing views, and Firebase integration.",
      problemSolved:
        "Simplifies event coordination by bringing attendee registration, ticketing, and organizer tracking into a unified web tool.",
      keyFeatures: [
        "Event listing and attendee ticketing workflows",
        "Organizer dashboard for managing event details",
        "Real-time attendee tracking backed by Firebase",
      ],
      technicalChallenges: [
        "Keeping organizer and attendee views synchronized with real-time Firebase updates",
        "Maintaining consistent responsive layouts across team-built UI screens",
      ],
      status: "Deployed (Team Project)",
      accentGradient: "from-[#35006F]/25",
    },
    {
      id: "heart-disease-prediction",
      title: "Heart Disease Risk Prediction",
      description:
        "Educational machine learning project exploring cardiovascular risk prediction using Python, Scikit-learn (Logistic Regression), and Streamlit.",
      overview:
        "An educational machine learning project that explores cardiovascular risk prediction from patient-related features. It covers exploratory data analysis, preprocessing, model comparison experiments, and an interactive Streamlit web interface. Not a diagnostic medical tool.",
      category: "ML & Data",
      technologies: [
        "Python",
        "Pandas",
        "NumPy",
        "Scikit-learn",
        "Streamlit",
        "Matplotlib",
        "Seaborn",
      ],
      githubUrl: "https://github.com/samit2059/HeartDiseaseAnalysis",
      collaborationType: "individual",
      collaborationLabel: "Educational ML Project",
      myContribution:
        "Performed exploratory data analysis in Jupyter Notebook, implemented preprocessing and StandardScaler pipelines, compared multiple classifiers, serialized the Logistic Regression model, and built the Streamlit prediction app.",
      problemSolved:
        "Demonstrates an end-to-end educational ML workflow—from raw tabular healthcare dataset exploration to an interactive prediction interface—without claiming clinical validation.",
      keyFeatures: [
        "Exploratory Data Analysis (EDA) with Matplotlib and Seaborn visualizations",
        "Data preprocessing, categorical encoding (columns.pkl), and StandardScaler normalization",
        "Model comparison experiments across Logistic Regression, KNN, Naive Bayes, Decision Tree, and SVM",
        "Serialized Logistic Regression model (LogisticRegression.pkl) served via an interactive Streamlit UI",
      ],
      technicalChallenges: [
        "Ensuring consistent feature encoding and StandardScaler transformation between notebook training and Streamlit inference",
        "Designing an intuitive input form for patient-related features while framing outputs strictly as educational",
      ],
      status: "Completed (Educational Project)",
      accentGradient: "from-[#A855F7]/25",
    },
    {
      id: "i-space-store",
      title: "I-Space Store",
      description:
        "MERN stack project focused on backend e-commerce/CRUD logic, JWT authentication, role-based access, and MongoDB integration.",
      overview:
        "An individual MERN stack learning project centered on core backend architecture—implementing Node.js/Express REST endpoints, MongoDB persistence, file uploads, and authentication flows alongside a React frontend.",
      category: "Full-Stack",
      technologies: ["React", "Node.js", "MongoDB", "Express"],
      image: "/E-commerce.jpeg.png",
      githubUrl: "https://github.com/samit2059/iNoteBook",
      collaborationType: "individual",
      collaborationLabel: "Individual Project",
      myContribution:
        "Built both the Express/MongoDB backend API routes (authentication, CRUD, role-based middleware, file upload handling) and the React client integration.",
      problemSolved:
        "Provided hands-on practice structuring full-stack MERN authentication, database models, and protected API routes.",
      keyFeatures: [
        "JWT-based user authentication and protected API routes",
        "MongoDB data modeling and full CRUD operations via Express",
        "Role-based access control and upload handling in the backend",
      ],
      technicalChallenges: [
        "Structuring clean separation between authentication middleware, controllers, and MongoDB schemas",
        "Connecting React client state with authenticated REST API endpoints",
      ],
      status: "Source Available",
      accentGradient: "from-[#C084FC]/25",
    },
    {
      id: "vibe-couture",
      title: "Vibe Couture",
      description:
        "An experimental 3D product showcase using Three.js to explore spatial product presentation in online fashion retail.",
      overview:
        "An interactive frontend experiment combining React, Three.js, and React Spring to let users inspect fashion items in 3D space rather than static product photos.",
      category: "Interactive / 3D",
      technologies: ["Three.js", "React", "React Spring"],
      image: "/vibeCouture.jpeg.png",
      liveUrl: "https://vibecouture.web.app/",
      collaborationType: "individual",
      collaborationLabel: "Individual Project",
      myContribution:
        "Implemented the React interface, Three.js 3D scene integration, and React Spring motion transitions.",
      problemSolved:
        "Explores how interactive 3D viewpoints can improve spatial awareness compared to flat 2D product thumbnails.",
      keyFeatures: [
        "Interactive 3D product showcase powered by Three.js",
        "Smooth UI transitions with React Spring",
        "Responsive web deployment on Firebase Hosting",
      ],
      technicalChallenges: [
        "Balancing 3D rendering responsiveness with smooth UI transitions in React",
      ],
      status: "Deployed",
      accentGradient: "from-[#A855F7]/25",
    },
    {
      id: "hult-prize-hub",
      title: "Hult Prize Hub",
      description:
        "Web platform for Hult Prize at Samriddhi College, showcasing winners, mentors, and campus entrepreneurship initiatives.",
      overview:
        "A campus event and entrepreneurship showcase built for Hult Prize at Samriddhi College to highlight participating teams, mentors, and program updates.",
      category: "Frontend & UI",
      technologies: ["React", "Framer Motion", "Postman"],
      image: "/hultprizeatsamriddhi.jpeg.png",
      liveUrl: "https://hultprizeatsamriddhi.web.app/",
      collaborationType: "collaborative",
      collaborationLabel: "Campus Team",
      myContribution:
        "Contributed to the React frontend UI, Framer Motion animations, and API testing with Postman as part of the campus Web & Tech team.",
      problemSolved:
        "Gives students and mentors a central, accessible hub for campus Hult Prize information and showcases.",
      keyFeatures: [
        "Structured sections for winners, mentors, and campus impact",
        "Smooth Framer Motion page and card transitions",
        "Responsive layout for mobile and desktop visitors",
      ],
      technicalChallenges: [
        "Delivering a clean, fast-loading showcase under campus event timelines",
      ],
      status: "Deployed",
      accentGradient: "from-[#A855F7]/20",
    },
    {
      id: "elite-portfolio",
      title: "Developer Portfolio",
      description:
        "This React, TypeScript, and Vite portfolio featuring interactive particle backgrounds, Framer Motion transitions, and a floating developer terminal.",
      overview:
        "My personal developer portfolio built with React, TypeScript, Tailwind CSS, and Vite—designed to present case studies, skills, and an interactive floating terminal cleanly across all devices.",
      category: "Interactive / 3D",
      technologies: ["TypeScript", "React", "Tailwind CSS", "Vite"],
      image: "/portfolio.jpeg.png",
      liveUrl: "/",
      isInternal: true,
      collaborationType: "individual",
      collaborationLabel: "Individual Project",
      myContribution:
        "Designed and built the full frontend architecture, centralized typed data layer, particle/starfield effects, floating terminal, and responsive case study views.",
      problemSolved:
        "Presents my projects, collaborative work, and technical skills clearly and honestly for internship recruiters.",
      keyFeatures: [
        "Centralized TypeScript data architecture shared by Work page and Terminal",
        "Interactive particle hero and global non-interactive starfield",
        "Floating interactive developer terminal with command history and autocomplete",
      ],
      technicalChallenges: [
        "Keeping particle and orbital animations smooth on mobile while respecting prefers-reduced-motion",
      ],
      status: "Active",
      accentGradient: "from-[#C084FC]/20",
    },
  ],
  education: [
    {
      institution: "Samriddhi College",
      period: "Present",
      details:
        "B.Sc. CSIT (Computer Science and Information Technology) — currently studying.",
      status: "Ongoing",
    },
    {
      institution: "Khwopa Secondary School",
      period: "2080 B.S.",
      details: "Completed +2 with honors in Mathematics and Physics (GPA: 3.59).",
      status: "Completed",
    },
    {
      institution: "Jaycees Secondary School",
      period: "2078 B.S.",
      details: "Completed secondary education with excellence results (GPA: 3.50).",
      status: "Completed",
    },
  ],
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
  ],
};
