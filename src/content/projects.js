export const projects = [
  {
    "id": "ai-infocus",
    "name": "AI-Infocus",
    "description": "An automated publishing workflow connects news sources, AI processing, persistent storage, and a public reading interface.",
    "url": "https://ai-infocus.vercel.app/",
    "image": "/images/ai-infocus-cover.webp",
    "linkLabel": "View project",
    "category": "AI / End-to-end automation",
    "skills": [
      {
        "name": "Python",
        "type": "Engineering"
      },
      {
        "name": "Next.js",
        "type": "Engineering"
      },
      {
        "name": "Postgres",
        "type": "Engineering"
      },
      {
        "name": "LLM integration",
        "type": "Engineering"
      },
      {
        "name": "Workflow automation",
        "type": "Engineering"
      }
    ],
    "startYear": 2024,
    "endYear": 2025,
    "headline": "AI news, from source to reader.",
    "overview": "An automated publishing workflow connects news sources, AI processing, persistent storage, and a public reading interface.",
    "workflow": [
      {
        "title": "Source ingestion & relevance filtering",
        "description": "Python fetches RSS entries, filters by AI relevance and recency, and extracts article content."
      },
      {
        "title": "LLM enrichment & classification",
        "description": "An LLM refactors and classifies content before it is saved."
      },
      {
        "title": "Persistent content storage",
        "description": "Neon / Vercel Postgres stores articles as the central source of truth."
      },
      {
        "title": "Database-backed delivery",
        "description": "Next.js renders news from the database and exposes an articles API with response caching."
      },
      {
        "title": "Scheduled pipeline execution",
        "description": "An hourly GitHub Actions workflow runs ingestion independently of frontend deployments."
      }
    ],
    "technologies": [
      "Python",
      "Next.js",
      "Postgres",
      "Gemini API",
      "GitHub Actions",
      "Vercel"
    ],
    "repository": "https://github.com/HHristov22/ai-infocus",
    "summary": "Collects AI news from RSS feeds, processes and tags articles with an LLM, and publishes them through a searchable reading interface without routine manual publishing.",
    "workflowTitle": "From ingestion to publication."
  },
  {
    "id": "ml-examples",
    "name": "Machine Learning Examples",
    "description": "A practical learning repository spanning data preparation, predictive models, and model selection.",
    "url": "https://github.com/HHristov22/ML_Examples",
    "image": "/images/ml-examples-cover.webp",
    "linkLabel": "View code",
    "category": "Machine learning",
    "skills": [
      {
        "name": "Python",
        "type": "Language"
      },
      {
        "name": "Machine learning",
        "type": "Domain"
      },
      {
        "name": "Algorithm implementation",
        "type": "Engineering"
      }
    ],
    "startYear": 2023,
    "endYear": 2024,
    "headline": "Machine learning, one implementation at a time.",
    "overview": "A practical learning repository spanning data preparation, predictive models, and model selection.",
    "workflow": [
      {
        "title": "Data preparation",
        "description": "Start with the data preprocessing examples."
      },
      {
        "title": "Predictive & unsupervised modelling",
        "description": "Explore regression, classification, clustering, and association-rule learning implementations."
      },
      {
        "title": "Advanced learning methods",
        "description": "Work through NLP, neural networks, dimensionality reduction, and reinforcement learning examples including UCB and Thompson Sampling."
      },
      {
        "title": "Model selection & boosting",
        "description": "Explore model selection and boosting examples, including XGBoost."
      }
    ],
    "technologies": [
      "Python",
      "Data preprocessing",
      "Regression",
      "Classification",
      "Reinforcement learning",
      "Model selection"
    ],
    "repository": "https://github.com/HHristov22/ML_Examples",
    "summary": "Provides runnable Python examples of regression, classification, clustering, reinforcement learning, and neural networks for studying and applying machine learning methods.",
    "workflowTitle": "From data to model selection."
  },
  {
    "id": "computer-vision-examples",
    "name": "Computer Vision Lab",
    "description": "A modular collection of Python scripts covering several ways to extract meaning from images.",
    "url": "https://github.com/HHristov22/ComputerVision_basic",
    "image": "/images/computer-vision-cover.webp",
    "linkLabel": "View code",
    "category": "Computer vision",
    "skills": [
      {
        "name": "Python",
        "type": "Language"
      },
      {
        "name": "Image processing",
        "type": "Domain"
      },
      {
        "name": "Edge detection",
        "type": "Technique"
      },
      {
        "name": "Classification",
        "type": "Technique"
      },
      {
        "name": "Face recognition",
        "type": "Technique"
      }
    ],
    "startYear": 2024,
    "endYear": 2024,
    "headline": "From pixels to patterns.",
    "overview": "A modular collection of Python scripts covering several ways to extract meaning from images.",
    "workflow": [
      {
        "title": "Image boundary detection",
        "description": "Explore Canny edge detection for identifying image boundaries."
      },
      {
        "title": "Visual classification",
        "description": "Work through basic image classification examples."
      },
      {
        "title": "Face recognition & verification",
        "description": "Explore scripts for face recognition and verification."
      },
      {
        "title": "Semantic scene segmentation",
        "description": "Use the semantic segmentation module to separate meaningful image regions."
      }
    ],
    "technologies": [
      "Python",
      "Canny edge detection",
      "Image classification",
      "Face recognition",
      "Semantic segmentation"
    ],
    "repository": "https://github.com/HHristov22/ComputerVision_basic",
    "summary": "Processes images to detect edges, classify visual content, recognise faces, and segment meaningful regions through focused Python modules.",
    "workflowTitle": "From pixels to visual understanding."
  },
  {
    "id": "cardfight",
    "name": "CardFight",
    "description": "A strategy card game with a machine learning algorithm that analyses the player’s decisions and adapts the opponent’s strategy.",
    "url": "https://github.com/HHristov22/CardFight",
    "image": "/images/CardFight.webp",
    "linkLabel": "View code",
    "category": "Game development",
    "skills": [
      {
        "name": "C#",
        "type": "Language"
      },
      {
        "name": "Machine learning",
        "type": "Domain"
      },
      {
        "name": "Adaptive strategies",
        "type": "Technique"
      },
      {
        "name": "Player behaviour analysis",
        "type": "Technique"
      },
      {
        "name": "Game logic",
        "type": "Engineering"
      }
    ],
    "startYear": 2018,
    "endYear": 2019,
    "headline": "A strategy card game with an adaptive ML opponent.",
    "overview": "The game combines turn-based number strategy with an adaptive computer opponent. A machine learning algorithm analyses the player’s decisions and adjusts the opponent’s strategy in response to their style of play.",
    "workflow": [
      {
        "title": "Difficulty & initial game state",
        "description": "Choose a difficulty level and begin with a random set of numbered cards."
      },
      {
        "title": "Player decisions & state transitions",
        "description": "Select cards to change the number on the battlefield."
      },
      {
        "title": "ML-driven player analysis & strategy adaptation",
        "description": "The machine learning (ML) algorithm analyses the player’s choices, identifies patterns in their play, and adapts the computer opponent’s move selection to their behaviour."
      },
      {
        "title": "Win-condition evaluation",
        "description": "The game ends when a player is forced to make the displayed number negative."
      }
    ],
    "technologies": [
      "C#",
      "Machine learning",
      "Adaptive strategies",
      "Player behaviour analysis",
      "Turn-based game logic",
      "Difficulty levels"
    ],
    "repository": "https://github.com/HHristov22/CardFight",
    "summary": "A card game where players use numbered cards to force their opponent to make the displayed number negative. A machine learning algorithm analyses how the player plays and adapts the computer opponent’s decisions.",
    "workflowTitle": "Game mechanics & ML-driven adaptation."
  },
  {
    "id": "meetme",
    "name": "MeetMe",
    "description": "A calendar and virtual-room application for teachers and students, with meeting delays and participant communication.",
    "url": "https://github.com/HHristov22/MeetMe",
    "image": "/images/MeetMe.webp",
    "linkLabel": "View code",
    "category": "Web application",
    "skills": [
      {
        "name": "JavaScript",
        "type": "Language"
      },
      {
        "name": "PHP",
        "type": "Language"
      },
      {
        "name": "HTML & CSS",
        "type": "Frontend"
      },
      {
        "name": "Scheduling workflows",
        "type": "Product"
      }
    ],
    "startYear": 2023,
    "endYear": 2023,
    "headline": "Scheduling that accounts for real meetings.",
    "overview": "A calendar and virtual-room application for teachers and students, with meeting delays and participant communication.",
    "workflow": [
      {
        "title": "Room scheduling & participant management",
        "description": "Teachers create rooms with a start time, duration, and selected participants. Existing rooms can be imported and exported as CSV."
      },
      {
        "title": "Duration changes & delay tracking",
        "description": "Teachers extend or reduce meeting times and track accumulated delays."
      },
      {
        "title": "Participant updates & private comments",
        "description": "Affected students receive delay information. Comments are visible to the teacher and participants."
      },
      {
        "title": "Virtual meeting access",
        "description": "Participants enter the virtual meeting through a generated Jitsi Meet link."
      }
    ],
    "technologies": [
      "JavaScript",
      "PHP",
      "HTML & CSS",
      "Jitsi Meet",
      "CSV import / export"
    ],
    "repository": "https://github.com/HHristov22/MeetMe",
    "summary": "Lets teachers schedule consultations and project defenses, manage participants and delays, and connect students to virtual meeting rooms.",
    "workflowTitle": "From scheduling to the meeting room."
  },
  {
    "id": "portfolio",
    "name": "Developer Portfolio",
    "description": "A modular React application with data-driven projects, responsive styling, accessible interactions, and automated checks.",
    "url": "https://github.com/HHristov22/hhristov",
    "image": "/images/portfolio-cover.webp",
    "linkLabel": "View code",
    "category": "Web development",
    "skills": [
      {
        "name": "React",
        "type": "Framework"
      },
      {
        "name": "JavaScript",
        "type": "Language"
      },
      {
        "name": "Material UI",
        "type": "UI library"
      },
      {
        "name": "CSS Modules",
        "type": "Styling"
      },
      {
        "name": "Vite",
        "type": "Tooling"
      },
      {
        "name": "Vitest",
        "type": "Testing"
      }
    ],
    "startYear": 2024,
    "endYear": 2026,
    "periodLabel": "one last tweak…",
    "headline": "A portfolio built to keep evolving.",
    "overview": "A modular React application with data-driven projects, responsive styling, accessible interactions, and automated checks.",
    "workflow": [
      {
        "title": "Content-driven composition",
        "description": "Profile, skills, certificates, and project data are maintained separately from UI components."
      },
      {
        "title": "Project discovery & detail navigation",
        "description": "Visitors browse project summaries and open dedicated detail pages for the implementation workflow."
      },
      {
        "title": "Accessible interface interactions",
        "description": "A terminal-inspired introduction, certificate previews, and a contact form provide focused interaction."
      },
      {
        "title": "Automated quality checks",
        "description": "ESLint, Vitest, and Vite check code quality, key interactions, and production builds."
      }
    ],
    "technologies": [
      "React",
      "JavaScript",
      "CSS Modules",
      "Material UI",
      "EmailJS",
      "Vitest",
      "Vite"
    ],
    "repository": "https://github.com/HHristov22/hhristov",
    "summary": "Presents projects, skills, and certificates in a responsive interface, with dedicated project pages, document previews, a downloadable CV, and a contact form.",
    "workflowTitle": "Content, interaction & delivery."
  }
];
