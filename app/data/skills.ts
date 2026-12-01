import type { SkillGroup } from "~/data/types";

export const skillGroups: SkillGroup[] = [
  {
    category: "Programming",
    items: [
      "Python for data science, ML/DL development, GUI development, and process automation.",
      "SQL, Java, C, R, and JavaScript.",
      "Chinese — HSK Level 3.",
    ],
  },
  {
    category: "Data & ML",
    items: [
      "ML, deep learning, and generative-AI model development.",
      "Data visualisation, big-data processing, and 3D microscopy image analysis.",
      "Cloud deployment with Docker and CI/CD.",
    ],
  },
  {
    category: "Maths & Delivery",
    items: [
      "Probability, statistics, derivatives pricing, and portfolio optimisation.",
      "API and UI design, testing, and computational optimisation.",
      "Git, package management, and reproducible analysis workflows.",
    ],
  },
];

// Tooling shown as icon chips (labels render as plain text where no icon exists).
export const tooling: string[] = [
  "Python",
  "SQL",
  "Java",
  "C",
  "R",
  "JavaScript",
  "Git",
  "Docker",
];
