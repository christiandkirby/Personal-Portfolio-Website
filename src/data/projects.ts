export type ShotKind = "app" | "net" | "wave" | "cards";

export interface Project {
  id: string;
  title: string;
  summary: string;
  stack: string[];
  github: string;
  live?: string; // leave empty to hide the "Live demo" button
  shot: ShotKind;
  problem: string;
  solution: string;
  role: string[];
  architecture: { label: string; detail: string }[];
}

export const projects: Project[] = [
  {
    id: "dukemeals",
    title: "DukeMeals",
    summary: "A full-stack tracker for Duke students’ meals, nutrition and food-point spending.",
    stack: ["React", "Express", "PostgreSQL", "Supabase", "Vercel"],
    github: "https://github.com/AFJava/dupoints-macros",
    live: "", // TODO: your Vercel URL for DukeMeals
    shot: "app",
    problem:
      "Duke students pay for dining with food points, but there’s no simple way to see how fast those points are going or what the meals add up to nutritionally.",
    solution:
      "A web app where students log meals, track calories and macros against their own goals, and watch food-point spending over the semester. Built by a four-person team for CS 316 (Databases).",
    role: [
      "Set up the Supabase organization and PostgreSQL project",
      "Designed and implemented the frontend in React 19 and Vite based on Figma designs",
      "Implemented user authentication using Supabase Auth",
      "Developed REST API endpoints using Node.js and Express 5",
      "Integrated the frontend, backend, and Supabase PostgreSQL database",
      "Implemented meal logging, meal history, and daily nutrition summaries",
      "Built Go-To Meals functionality and the ability to log previously recorded meals again",
      "Developed user profile and meal tracking functionality",
      "Implemented authenticated API requests using bearer tokens and middleware",
      "Tested and debugged API integrations, database queries, and authentication flows",
      "Deployed the application on Vercel",
    ],
    architecture: [
      { label: "Frontend", detail: "React" },
      { label: "API", detail: "Express" },
      { label: "Database", detail: "Supabase Postgres" },
    ],
  },
  {
    id: "foodlens",
    title: "FoodLens",
    summary: "A food photo classifier trained on the Food-101 dataset, built as my Applied ML capstone.",
    stack: ["Python", "PyTorch", "Computer vision"],
    github: "https://github.com/christiandkirby/food-lens",
    shot: "net",
    problem:
      "Logging food by hand is slow. A model that recognizes a dish from a photo is the first step toward faster, friendlier meal tracking.",
    solution:
      "An image classifier that predicts which of Food-101’s 101 dish categories a photo shows, trained on Duke CS GPU nodes and shipped with a demo and a technical walkthrough.",
    role: [
      "Independently developed the end-to-end machine learning pipeline",
      "Prepared and processed the Food-101 dataset for model training",
      "Implemented model training and evaluation workflows",
      "Explored contrastive learning for food image classification",
      "Configured and executed GPU training jobs on the Duke CS cluster",
      "Evaluated model performance and documented experimental results",
      "Documented environment setup, dataset attribution, and reproducibility instructions in the repository",
    ],
    architecture: [
      { label: "Input", detail: "Food photo" },
      { label: "Model", detail: "Image classifier" },
      { label: "Output", detail: "1 of 101 dishes" },
    ],
  },
  {
    id: "genre",
    title: "Music Genre Prediction",
    summary: "Predicts a song’s genre from audio features, comparing Logistic Regression with an SVM.",
    stack: ["Python", "scikit-learn", "MFCCs"],
    github: "https://github.com/Kaijing-Zheng/MusicGenrePrediction", // TODO: link the exact repo
    shot: "wave",
    problem:
      "Genre is fuzzy, and raw audio is high-dimensional. The question was how far classic models can get on compact audio features.",
    solution:
      "Extracted MFCC features from audio clips and compared Logistic Regression against a Support Vector Machine, reaching 65.9% accuracy. Built with Duke Applied Machine Learning.",
    role: [
      "Extracted Mel-Frequency Cepstral Coefficients (MFCCs) from audio samples",
      "Developed a feature extraction and preprocessing pipeline for audio classification",
      "Implemented and compared Logistic Regression and Support Vector Machine classifiers",
      "Evaluated model performance using classification accuracy",
      "Achieved 65.9% classification accuracy",
    ],
    architecture: [
      { label: "Audio", detail: "clips" },
      { label: "Features", detail: "MFCCs" },
      { label: "Models", detail: "LogReg · SVM" },
    ],
  },
  {
    id: "uno",
    title: "UNO, on the Web",
    summary: "A pass-and-play UNO game for 2 to 4 players, grown from a command-line version into a web app.",
    stack: ["Python", "Flask", "JavaScript", "Render"],
    github: "https://github.com/christiandkirby/Python-UNO-Game", 
    live: "https://python-uno-game.onrender.com", // TODO: link the exact repo
    shot: "cards",
    problem:
      "I wanted to learn how game state, rules and a UI fit together by building a game I know well from scratch.",
    solution:
      "A Flask backend runs the rules; an HTML/CSS/JS frontend shows each player’s hand with a synthwave, glass-panel look. Includes an UNO button with penalty logic and a zone-based layout for opponents.",
    role: [
  "Initially developed as a command-line UNO game before rebuilding it as a web application",
  "Designed and implemented the game rules engine in Python",
  "Implemented turn management, game-state tracking, and card-play validation",
  "Developed UNO-call penalty logic to enforce game rules",
  "Integrated the Python game logic with the web application",
  "Deployed the application on Render",
],
    architecture: [
      { label: "Frontend", detail: "HTML/CSS/JS" },
      { label: "Server", detail: "Flask" },
      { label: "Game", detail: "Rules engine" },
    ],
  },
];
