import autoRenter from "../assets/images/auto-renter.webp";
import bakery from "../assets/images/bakery-website.webp";
import certificateGenerator from "../assets/images/certificate-generator.png";
import weatherApp from "../assets/images/weather-app.webp";
import volunteerManagements from "../assets/images/volunteer-managements.png";
import examBooking from "../assets/images/exam-booking.webp";
import siraj from "../assets/images/siraj.webp";

const projects = [
  {
    id: 1,
    title: "Siraj - Quran Companion",
    type: "Full Stack",
    description:
      "Full-stack Quran companion platform for reading, listening to recitations, exploring translations and tafsir, and bookmarking verses",
    tech: ["Laravel", "React", "Vite", "Tailwind", "MySQL"],
    pic: siraj,
    liveDemo: "https://siraj-frontend-mzfh.onrender.com",
    features: [
      "Browse Surahs and read Quran verses with translations",
      "Listen to Quran recitations with selectable reciters",
      "Explore Arabic and English translations and Mukhtasar Tafsir",
      "Search Quran verses by words or phrases",
      "Save and manage bookmarked verses without creating an account",
      "Customize language, appearance, and Quran reading fonts",
    ],
    challenges: [
      "Integrating Quran APIs and handling Quran text, translations, and tafsir",
      "Building a reliable audio player with playback controls and verse synchronization",
      "Managing guest bookmarks without requiring user authentication",
      "Deploying the Laravel backend and React frontend in a production environment",
    ],
    learned: [
      "How to build and deploy a full-stack application using Laravel and React",
      "How to integrate external APIs for Quran content and recitations",
      "How to manage audio playback and application state in React",
      "How to configure production deployment and database connections",
    ],
  },
  {
    id: 2,
    title: "Auto Renter",
    type: "Full Stack",
    description: "Full-stack car rental management system",
    tech: ["Laravel", "Tailwind"],
    pic: autoRenter,
    liveDemo: "https://auto-renter-demo.onrender.com",
    features: [
      "Full-stack application flow",
      "Responsive customer-facing interface",
      "Tailwind-based UI system",
    ],
    challenges: [
      "Keeping frontend screens aligned with backend data needs",
      "Designing a clear flow for a multi-step rental experience",
    ],
    learned: [
      "How to structure Laravel and Tailwind together in a production-style app",
      "How small interface decisions affect user experience",
    ],
  },
  {
    id: 3,
    title: "Bakery Website",
    type: "HTML / CSS / JS",
    description: "Modern and responsive bakery storefront website",
    tech: ["HTML", "CSS", "JavaScript"],
    pic: bakery,
    liveDemo: "https://000sms000.github.io/bakery-website/",
    features: [
      "Modern storefront presentation",
      "Responsive page sections",
      "Interactive JavaScript enhancements",
    ],
    challenges: [
      "Balancing visual style with readability",
      "Keeping the page lightweight without a framework",
    ],
    learned: [
      "How to build polished static interfaces with core web technologies",
      "How spacing and typography shape a brand-focused page",
    ],
  },

  {
    id: 4,
    title: "WEATHER APP",
    type: "API / Node.js",
    description: "Weather application powered by the OpenWeather API",
    tech: ["HTML", "CSS", "JavaScript", "Node.js", "API"],
    pic: weatherApp,
    liveDemo: "https://weather-xwda.onrender.com/",
    features: [
      "API-powered weather lookup",
      "Real-time weather data",
      "City-based weather search",
    ],
    challenges: [
      "Handling external API requests and responses",
      "Managing API errors and missing city input",
    ],
    learned: [
      "How to build and consume a REST API",
      "How to securely handle API keys using environment variables",
    ],
  },

  {
    id: 5,
    title: "CERTIFICATE GENERATOR",
    type: "MERN Stack",
    description: "Web application for creating and managing certificates",
    tech: ["React", "MongoDB", "Node.js"],
    pic: certificateGenerator,
    features: [
      "Certificate generation workflow",
      "React-driven interface",
      "Node.js and MongoDB data layer",
    ],
    challenges: [
      "Coordinating generated output with user-entered data",
      "Keeping the form flow clear for repeated use",
    ],
    learned: [
      "How to connect a React interface to a backend data model",
      "How output-focused apps benefit from predictable validation",
    ],
  },

  {
    id: 6,
    title: "VOLUNTEER MANAGEMENT",
    type: "Full Stack",
    description:
      "Volunteer management system for organizing volunteers, workplaces, and tasks",
    tech: ["Laravel", "Livewire", "MySQL", "Tailwind"],
    pic: volunteerManagements,
    features: [
      "Volunteer management",
      "Workplace and task management",
      "Volunteer task assignment",
      "Admin dashboard",
    ],
    challenges: [
      "Managing relationships between volunteers, workplaces, and tasks",
      "Designing an efficient workflow for task assignments",
    ],
    learned: [
      "How to build a complete management system with Laravel and Livewire",
      "How to design database relationships for a real-world application",
    ],
  },
  {
    id: 7,
    title: "Exam Booking System",
    type: "Full Stack",
    description: "Full-stack exam booking and management system",
    tech: ["Laravel", "Filament", "PostgreSQL", "Tailwind"],
    pic: examBooking,
    liveDemo: "https://exam-booking-bedz.onrender.com",
    features: [
      "Exam booking and request management",
      "Role-based permissions and authentication",
      "Course and center management",
      "Responsive Filament admin dashboard",
    ],
    challenges: [
      "Managing relationships between exams, courses, centers, and users",
      "Designing a clear workflow for exam requests and approvals",
    ],
    learned: [
      "How to build a complete management system with Laravel and Filament",
      "How to work with PostgreSQL in a production environment",
    ],
  },
];

export default projects;
