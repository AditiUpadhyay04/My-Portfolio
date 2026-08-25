const projects = [
  {
    name: "CodeBattle",
    description:
      "A full-stack real-time coding platform where developers compete in 1v1 coding battles with live matchmaking, AI-generated challenges, and synchronized battle experiences.",
    technologies: [
      "React",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Socket.IO",
      "Monaco Editor",
      "Google GenAI",
    ],
    features: [
      "Real-time 1v1 matchmaking and battle rooms using Socket.IO",
      "AI-powered coding problem generation using Google GenAI",
      "Integrated Monaco code editor with test-case execution",
      "Live player stats, match history, and global leaderboards",
    ],
    github: "https://github.com/AditiUpadhyay04/Code-Battle",
    live: "https://code-battle-frontend-seven.vercel.app/",

    images: [
      "/projects/codebattle.png",
      "projects/codebattle-arena.png",
      "projects/codebattle-matchmaking.png",
    ],
  },

  {
    name: "Weather Application",
    description:
      "A responsive weather application that fetches real-time weather data by city and displays temperature, humidity, and feels-like conditions.",
    technologies: ["React", "JavaScript", "REST API"],
    features: [
      "Search weather by city",
      "Real-time weather data",
      "Displays temperature, humidity, and feels-like conditions",
    ],
    github: "https://github.com/AditiUpadhyay04/Weather-Application",
    live: "https://weather-application-rust-ten.vercel.app/",

    images: ["/projects/weather-search.png", "projects/weather-detail.png"],
  },

  {
    name: "News Portal Website",
    description:
      "A responsive news platform that fetches and organizes real-time news content, allowing users to discover, search, and explore articles across multiple categories.",
    technologies: ["React", "JavaScript", "Tailwind CSS", "Axios"],
    features: [
      "Real-time news fetching through REST APIs",
      "Category-based browsing across multiple news topics",
      "Search and explore news articles",
      "Detailed article view with source information",
      "Responsive interface for different screen sizes",
    ],
    github: "https://github.com/AditiUpadhyay04/News_Portal_Website",
    live: "",

    images: ["/projects/news-home.png", "projects/article-detail.png"],
  },
];

export default projects;
