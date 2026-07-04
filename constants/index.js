import GithubIcon from "./../public/assets/icons/github.svg";
import LinkedInIcon from "./../public/assets/icons/linkedin.svg";
import LeetCodeIcon from "./../public/assets/icons/leetcode.svg";
import InstagramIcon from "./../public/assets/icons/instagram.svg";
import FrontendIcon from "./../public/assets/icons/frontend.svg";
import LeaderShipIcon from "./../public/assets/icons/leadership.svg";
import ProblemSolvingIcon from "./../public/assets/icons/problem-solving.svg";
import FreelancerIcon from "./../public/assets/icons/freelance.svg";
import BackendIcon from "./../public/assets/icons/backend.svg";
import FullStackIcon from "./../public/assets/icons/full-stack.svg";

const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "skills",
    title: "Skills",
  },
  {
    id: "projects",
    title: "Projects",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Full Stack Developer",
    icon: <FullStackIcon />,
  },
  {
    title: "Backend Engineer",
    icon: <BackendIcon />,
  },
  {
    title: "Cloud Computing",
    icon: <LeaderShipIcon />,
  },
  {
    title: "Machine Learning",
    icon: <ProblemSolvingIcon />,
  },
];

const technologies = {
  languages: [
    {
      name: "Java",
      icon: "/assets/tech/java.svg",
      link: "https://www.java.com/en/",
    },
    {
      name: "Python",
      icon: "/assets/tech/python.svg",
      link: "https://www.python.org/",
    },
    {
      name: "JavaScript",
      icon: "/assets/tech/javascript.svg",
      link: "https://262.ecma-international.org/",
    },
    {
      name: "SQL",
      icon: "/assets/tech/my-sql.png",
      link: "https://www.mysql.com/",
    },
    {
      name: "C++",
      icon: "/assets/tech/c.svg",
      link: "https://en.cppreference.com/w/c",
    },
  ],
  frameworks: [
    {
      name: "React",
      icon: "/assets/tech/react.svg",
      link: "https://react.dev/",
    },
    {
      name: "Node.js",
      icon: "/assets/tech/nodejs.svg",
      link: "https://nodejs.org/en",
    },
    {
      name: "Express.js",
      icon: "/assets/tech/expressjs.png",
      link: "https://expressjs.com/",
    },
    {
      name: "TailwindCSS",
      icon: "/assets/tech/tailwindcss.svg",
      link: "https://tailwindcss.com/",
    },
  ],
  libraries: [
    {
      name: "PyTorch",
      icon: "/assets/tech/python.svg",
      link: "https://pytorch.org/",
    },
    {
      name: "Scikit-learn",
      icon: "/assets/tech/python.svg",
      link: "https://scikit-learn.org/",
    },
    {
      name: "NumPy",
      icon: "/assets/tech/python.svg",
      link: "https://numpy.org/",
    },
    {
      name: "Pandas",
      icon: "/assets/tech/python.svg",
      link: "https://pandas.pydata.org/",
    },
    {
      name: "SHAP",
      icon: "/assets/tech/python.svg",
      link: "https://shap.readthedocs.io/",
    },
    {
      name: "Optuna",
      icon: "/assets/tech/python.svg",
      link: "https://optuna.org/",
    },
  ],
  tools: [
    {
      name: "Git",
      icon: "/assets/tech/git.svg",
      link: "https://git-scm.com/",
    },
    {
      name: "GitHub",
      icon: "/assets/icons/github.svg",
      link: "https://github.com/",
    },
    {
      name: "VS Code",
      icon: "/assets/tech/figma.svg",
      link: "https://code.visualstudio.com/",
    },
    {
      name: "Postman",
      icon: "/assets/tech/postman.svg",
      link: "https://www.postman.com/",
    },
  ],
  environments: [
    {
      name: "Docker",
      icon: "/assets/tech/docker.svg",
      link: "https://www.docker.com/",
    },
    {
      name: "Microsoft Azure",
      icon: "/assets/tech/firebase.svg",
      link: "https://azure.microsoft.com/",
    },
  ],
  databases: [
    {
      name: "MongoDB",
      icon: "/assets/tech/mongodb.svg",
      link: "https://www.mongodb.com/",
    },
    {
      name: "MongoDB Atlas",
      icon: "/assets/tech/mongodb.svg",
      link: "https://www.mongodb.com/atlas",
    },
    {
      name: "MySQL",
      icon: "/assets/tech/my-sql.png",
      link: "https://www.mysql.com/",
    },
  ],
};

const experiences = [
  {
    title: "Full Stack Developer Intern",
    company_name: "Purple Bean Agro Industries Pvt Ltd",
    icon: "/assets/company/purple-bean.svg",
    iconBg: "#E6DEDD",
    date: "May 2025 - July 2025",
    points: [
      "Developed secure REST APIs using Node.js and Express.js, implementing JWT authentication and Role-Based Access Control for secure data handling.",
      "Designed and managed MongoDB Atlas database architecture, optimizing query performance and ensuring scalable data storage solutions.",
      "Built a comprehensive Product Catalog system with advanced search optimization, improving data retrieval efficiency.",
      "Architected backend systems following industry best practices, contributing to the overall platform reliability and performance.",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "Prasad delivered exceptional work on our backend systems. His attention to security and code quality exceeded our expectations.",
    name: "Purple Bean Agro Team",
    designation: "Engineering",
    company: "Purple Bean Agro Industries",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
];

const projects = [
  {
    name: "Deepfake Detection System",
    description:
      "Production-ready Deepfake Detection system using Hybrid Deep Learning with Self-Attention mechanisms. Implements advanced neural network architectures to detect manipulated media with high accuracy, leveraging cutting-edge ML techniques for real-time inference.",
    tags: [
      {
        name: "python",
        color: "blue-text-gradient",
      },
      {
        name: "pytorch",
        color: "green-text-gradient",
      },
      {
        name: "deep-learning",
        color: "pink-text-gradient",
      },
      {
        name: "self-attention",
        color: "orange-text-gradient",
      },
      {
        name: "computer-vision",
        color: "yellow-text-gradient",
      },
    ],
    image: "/assets/projects/deepfake-detection.svg",
    source_code_link:
      "https://github.com/LuciferformH/deepfake-detection-score-using-machine-learning",
    deployed_link:
      "https://github.com/LuciferformH/deepfake-detection-score-using-machine-learning",
  },
  {
    name: "FactNext",
    description:
      "A clean, fast, and ad-free News & Blogs App built with Vite and React. Delivers smooth navigation and quick loading with multiple category exploration, article saving, and a responsive design for staying updated on any device.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "vite",
        color: "green-text-gradient",
      },
      {
        name: "javascript",
        color: "pink-text-gradient",
      },
      {
        name: "rest-api",
        color: "orange-text-gradient",
      },
    ],
    image: "/assets/projects/factnext.svg",
    source_code_link: "https://github.com/LuciferformH/FactNext-Project",
    deployed_link: "https://github.com/LuciferformH/FactNext-Project",
  },
  {
    name: "Purple Bean Agro Backend",
    description:
      "Backend architecture for Purple Bean Agro Industries featuring secure REST APIs with JWT authentication, RBAC, MongoDB Atlas integration, and a comprehensive Product Catalog with optimized search capabilities.",
    tags: [
      {
        name: "node.js",
        color: "blue-text-gradient",
      },
      {
        name: "express.js",
        color: "green-text-gradient",
      },
      {
        name: "mongodb",
        color: "pink-text-gradient",
      },
      {
        name: "jwt",
        color: "orange-text-gradient",
      },
      {
        name: "rbac",
        color: "yellow-text-gradient",
      },
    ],
    image: "/assets/projects/purple-bean.svg",
    source_code_link: "https://github.com/LuciferformH",
    deployed_link: "https://github.com/LuciferformH",
  },
  {
    name: "US Accident Severity Prediction",
    description:
      "A machine learning project that predicts US road accident severity (1-4) using weather, time, and road features. Trains and evaluates 4 ML models using F1 Score to handle class imbalance in the dataset.",
    tags: [
      {
        name: "python",
        color: "blue-text-gradient",
      },
      {
        name: "scikit-learn",
        color: "green-text-gradient",
      },
      {
        name: "pandas",
        color: "pink-text-gradient",
      },
      {
        name: "machine-learning",
        color: "orange-text-gradient",
      },
    ],
    image: "/assets/projects/us-accidents.svg",
    source_code_link: "https://github.com/LuciferformH/-us_accidents_ml",
    deployed_link: "https://github.com/LuciferformH/-us_accidents_ml",
  },
  {
    name: "MIDI Animator",
    description:
      "A Blender add-on that converts MIDI files into synchronized 3D animations by mapping music notes to object movements, enabling creation of audio-reactive visuals and automated animations.",
    tags: [
      {
        name: "python",
        color: "blue-text-gradient",
      },
      {
        name: "blender",
        color: "green-text-gradient",
      },
      {
        name: "midi",
        color: "pink-text-gradient",
      },
      {
        name: "3d-animation",
        color: "orange-text-gradient",
      },
    ],
    image: "/assets/projects/midi-animator.svg",
    source_code_link: "https://github.com/LuciferformH/MIDIAnimator-main",
    deployed_link: "https://github.com/LuciferformH/MIDIAnimator-main",
  },
  {
    name: "KrishiX Agricultural Marketplace",
    description:
      "A full-stack MERN marketplace and supply chain management system for agricultural products, connecting farmers directly with buyers and streamlining the agricultural supply chain.",
    tags: [
      {
        name: "typescript",
        color: "blue-text-gradient",
      },
      {
        name: "react",
        color: "green-text-gradient",
      },
      {
        name: "node.js",
        color: "pink-text-gradient",
      },
      {
        name: "mongodb",
        color: "orange-text-gradient",
      },
    ],
    image: "/assets/projects/krishix.svg",
    source_code_link:
      "https://github.com/LuciferformH/krishix-agricultural-marketplace",
    deployed_link:
      "https://github.com/LuciferformH/krishix-agricultural-marketplace",
  },
];

const socials = [
  {
    id: "github",
    icon: <GithubIcon />,
    link: "https://github.com/LuciferformH",
  },
  {
    id: "linkedin",
    icon: <LinkedInIcon />,
    link: "https://www.linkedin.com/in/prasad-harel",
  },
  {
    id: "leetcode",
    icon: <LeetCodeIcon />,
    link: "https://leetcode.com/u/prasadharel77/",
  },
];

const heroTexts = [
  "Full Stack Developer",
  500,
  "Backend Engineer",
  500,
  "Cloud Computing Enthusiast",
  500,
  "Machine Learning Developer",
  500,
  "Competitive Programmer",
  500,
  "Problem Solver",
  500,
];

export {
  navLinks,
  services,
  technologies,
  experiences,
  testimonials,
  projects,
  socials,
  heroTexts,
};
