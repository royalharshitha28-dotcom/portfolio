export const personalInfo = {
  name: "Thota Ganga Harshitha",
  title: "Python Full-Stack Developer | Data Enthusiast",
  subtitle: "Specializing in Python, Flask, Django, React, Node.js",
  about:
    "Determined and adaptable engineer with a strong foundation in Python, C, and SQL, aiming to leverage technical skills and problem-solving abilities in a dynamic tech environment. Experienced in full-stack web development using React, Node.js, Flask, Django, and skilled in data analysis and visualization using Pandas, Tableau, and Power BI.",
  email: "royalharshitha28@gmail.com",
  phone: "+91 7981286120",
  github: "https://github.com/harshitha/githubl798",
  linkedin: "https://www.linkedin.com/in/thota-ganga-harshita/79812",
  resume: "https://drive.google.com/uc?export=download&id=1uhWnVv9sK3hAPBaqbgG0CSzk2W_arviM",
};

export const skills = [
  {
    category: "Languages",
    items: ["Python", "C", "R", "SQL", "HTML", "CSS", "JavaScript"],
  },
  {
    category: "Web Technologies & Frameworks",
    items: ["Flask", "Django", "React.js", "Node.js"],
  },
  {
    category: "Tools & Platforms",
    items: ["Tableau", "Matplotlib", "Power BI", "MongoDB", "Git", "GitHub", "Eclipse", "Excel"],
  },
  {
    category: "Automation & Testing",
    items: ["Selenium WebDriver", "TestNG", "JUnit", "Maven", "Manual Testing", "STLC/SDLC", "Test Case Writing", "Bug Reporting", "ECP"],
  },
  {
    category: "Databases",
    items: ["Microsoft SQL Server", "NoSQL databases"],
  },
  {
    category: "Soft Skills",
    items: ["Adaptability", "Teamwork", "Leadership", "Time Management", "Communication"],
  },
];

export const projects = [
  {
    title: "Barath Explorer",
    description: "Full-stack e-commerce website built with Django and modern web technologies",
    date: "Jun 2025 - Aug 2025",
    longDescription:
      "Developed a full-stack e-commerce website using Django, enabling dynamic product listing and database-driven functionality. Implemented backend logic and integrated database operations for efficient data storage, retrieval, and management. Designed a responsive user interface, demonstrating end-to-end web development and problem-solving skills.",
    techStack: [
      "Python",
      "Django",
      "HTML",
      "CSS",
      "JavaScript",
      "SQLite",
      "Git",
      "GitHub"
    ],
    features: [
      { 
        title: "Dynamic Product Listing", 
        desc: "Enabled dynamic product listing with database-driven functionality for seamless browsing.",
        icon: "ShoppingCart"
      },
      { 
        title: "Backend Logic & Database", 
        desc: "Implemented efficient backend logic with SQLite for data storage, retrieval, and management.",
        icon: "Database"
      },
      { 
        title: "Responsive UI Design", 
        desc: "Designed a responsive user interface showcasing end-to-end web development skills.",
        icon: "Layout"
      }
    ],
    architecture: {
      description: "Full-stack Django architecture with MVC pattern and relational database.",
      steps: [
        { label: "Frontend", tech: "HTML, CSS, JavaScript", icon: "Monitor" },
        { label: "Backend", tech: "Python + Django", icon: "Server" },
        { label: "Database", tech: "SQLite", icon: "Database" },
        { label: "Version Control", tech: "Git & GitHub", icon: "Code" }
      ]
    },
    challenges: [
      {
        title: "Full-Stack Integration",
        solution: "Seamlessly connected Django backend with a responsive frontend, ensuring smooth data flow between the database and UI."
      }
    ],
    github: "#",
    live: "#",
    image: "/projects/barath_explorer.png",
  },
  {
    title: "Waste Route Optimization System",
    description: "Smart waste management routing mapping optimizations",
    date: "May 2025 - Jun 2025",
    longDescription:
      "Developed a smart waste management routing system aimed at improving urban garbage collection efficiency by selecting optimal paths based on bin status and location data. Built a web application that finds the shortest routes using Dijkstra's algorithm based on bin status, supporting smarter waste management decisions.",
    techStack: [
      "Python",
      "Flask",
      "Dijkstra’s Algorithm",
      "Heaps",
      "JSON"
    ],
    features: [
      { 
        title: "Optimal Routing", 
        desc: "Selected optimal paths based on live bin status data.",
        icon: "Map"
      },
      { 
        title: "Algorithm Implementation", 
        desc: "Utilized Dijkstra's algorithm for shortest path calculation.",
        icon: "Activity"
      },
      { 
        title: "Web Integration", 
        desc: "Functional web app to visualize and plan waste collection.",
        icon: "Layout"
      }
    ],
    architecture: {
      description: "Algorithm-driven system for route calculation.",
      steps: [
        { label: "Data Modeling", tech: "JSON & Heaps", icon: "Database" },
        { label: "Algorithm", tech: "Dijkstra's", icon: "Code" },
        { label: "Backend Layer", tech: "Flask (Python)", icon: "Server" },
        { label: "Web View", tech: "Web Application", icon: "Monitor" }
      ]
    },
    challenges: [
      {
        title: "Graph Logic",
        solution: "Modeled bin locations effectively and tuned Dijkstra's algorithm for dynamic weights."
      }
    ],
    github: "#",
    live: "#",
    image: "/projects/route_optimization.png",
  },
  {
    title: "MYSHO",
    description: "Responsive e-commerce website with dynamic product listing and user-friendly UI",
    date: "Sep 2025 - Nov 2025",
    longDescription:
      "Developed a responsive e-commerce website with product listing, navigation, and user-friendly UI using HTML, CSS, and JavaScript. Implemented interactive features such as product display, dynamic content rendering, and basic user interactions. Deployed the project using GitHub, demonstrating version control and project hosting skills.",
    techStack: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Git & GitHub",
      "Flask",
      "React"
    ],
    features: [
      { 
        title: "Product Listing", 
        desc: "Interactive product display with dynamic content rendering.",
        icon: "ShoppingCart"
      },
      { 
        title: "Responsive UI", 
        desc: "Designed for all devices using CSS3 and modern web principles.",
        icon: "Layout"
      },
      { 
        title: "Interactive UX", 
        desc: "Seamless user interactions and navigation flow.",
        icon: "MousePointer"
      }
    ],
    architecture: {
      description: "Frontend-focused e-commerce application with a lightweight backend.",
      steps: [
        { label: "Frontend", tech: "React & JavaScript", icon: "Monitor" },
        { label: "Backend", tech: "Flask (Python)", icon: "Server" },
        { label: "Deployment", tech: "GitHub Pages / Vercel", icon: "Globe" },
        { label: "Version Control", tech: "Git & GitHub", icon: "Code" }
      ]
    },
    challenges: [
      {
        title: "Dynamic Content",
        solution: "Implemented efficient DOM manipulation and state management in React for real-time updates."
      }
    ],
    github: "#",
    live: "#",
    image: "/projects/mysho.png",
  },
  {
    title: "Analyzing Growth of EV Vehicles",
    description: "Data analysis project understanding EV adoption trends and patterns",
    date: "Jun 2025 - Aug 2025",
    longDescription:
      "Analyzed electric vehicle population data to understand adoption trends, vehicle performance, and distribution patterns across different cities and model years. Performed data cleaning, preprocessing, and exploratory data analysis using Python, Pandas, Matplotlib, and Seaborn to visualize EV types, electric range, popular makes/models, and geographic distribution. Identified key insights such as top EV brands, growth trends by model year, and electric range patterns, supporting data-driven understanding of EV adoption.",
    techStack: [
      "Python",
      "Pandas",
      "Matplotlib",
      "Seaborn",
      "Data Visualization"
    ],
    features: [
      { 
        title: "Data Cleaning", 
        desc: "Preprocessed raw EV population data for reliable analysis.",
        icon: "Filter"
      },
      { 
        title: "Exploratory EDA", 
        desc: "Visualized EV types, range, and geographic distribution.",
        icon: "BarChart"
      },
      { 
        title: "Insight Generation", 
        desc: "Identified top brands and growth trends to support decisions.",
        icon: "TrendingUp"
      }
    ],
    architecture: {
      description: "Data processing pipeline for insight extraction.",
      steps: [
        { label: "Data Source", tech: "Data Files", icon: "FileText" },
        { label: "Preprocessing", tech: "Python + Pandas", icon: "Code" },
        { label: "Visualization", tech: "Matplotlib & Seaborn", icon: "PieChart" },
        { label: "Insights", tech: "Analytical Reports", icon: "FileSearch" }
      ]
    },
    challenges: [
      {
        title: "Inconsistent Data",
        solution: "Implemented robust cleaning scripts using Pandas to handle nulls and format discrepancies."
      }
    ],
    github: "#",
    live: "#",
    image: "/projects/ev_analysis.png",
  },
];

export const internships = [
  {
    title: "Revenue Generation | Logic Building, Programming and Data Structures",
    type: "Training",
    date: "Jul 2025 - Sep 2025",
    description:
      "Training program focused on logic building, data structures, and practical application integration.",
    techStack: [
      "HTML",
      "CSS",
      "JavaScript",
      "Leaflet.js",
      "Backend Integration"
    ],
    bullets: [
      "Enhanced and optimized the frontend UI using HTML, CSS, JavaScript, and Leaflet.js to build an interactive map-based visualization system.",
      "Implemented server-side logic for data handling, route optimization, and ensured smooth end-to-end frontend/backend integration.",
      "Strengthened analytical thinking and algorithmic problem-solving skills by developing a functional, real-world waste management prototype."
    ],
    live: "#",
  },
];

export const achievements = [
  {
    title: "Python Gold Badge",
    date: "Jan 2026",
    description:
      "Earned Python Gold Badge on HackerRank by solving multiple coding challenges and demonstrating strong programming and logical problem-solving skills.",
  },
  {
    title: "One World Competition",
    date: "May 2025",
    description:
      "Participated as a member of the Andhra Pradesh team in One World, showcasing effective teamwork and achieving 2nd Runner-Up.",
  },
];

export const certifications = [
  {
    name: "SQL",
    issuer: "HackerRank",
    date: "Jan 2026",
    link: "#",
  },
  {
    name: "Python",
    issuer: "HackerRank",
    date: "Jan 2026",
    link: "#",
  },
  {
    name: "Cloud Computing",
    issuer: "NPTEL",
    date: "Oct 2025",
    link: "#",
  },
  {
    name: "Frontend Developer (React)",
    issuer: "HackerRank",
    date: "Mar 2026",
    link: "#",
  },
];

export const education = [
  {
    institution: "Lovely Professional University",
    degree: "Bachelor of Technology in Information Technology",
    score: "CGPA: 7.3",
    location: "Phagwara, Punjab",
    duration: "Aug 2023 – Present",
  },
  {
    institution: "Narayana Jr College",
    degree: "Intermediate (MPC)",
    score: "Percentage: 83%",
    location: "Kadapa, Andhra Pradesh",
    duration: "Mar 2021 – May 2023",
  },
  {
    institution: "Saibaba High School",
    degree: "Matriculation",
    score: "Percentage: 99.8%",
    location: "Kadapa, Andhra Pradesh",
    duration: "Mar 2020 – May 2021",
  },
];