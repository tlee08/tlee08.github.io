import type { SkillGroup } from "~/data/types";

export const skillGroups: SkillGroup[] = [
  {
    category: "Programming",
    items: [
      "Python for data science, machine learning, and automation.",
      "SQL, Java, C, R, and JavaScript.",
    ],
  },
  {
    category: "Tools & Practices",
    items: [
      "Git, Docker, and CI/CD.",
      "API design and UI design.",
      "Testing and optimisation.",
    ],
  },
  {
    category: "Specialities",
    items: [
      "Machine learning, deep learning, and generative AI.",
      "Data visualisation and big-data processing.",
      "3D image analysis and cloud deployment.",
    ],
  },
  {
    category: "Quantitative",
    items: [
      "Probability and statistics.",
      "Derivatives pricing and portfolio optimisation.",
    ],
  },
  {
    category: "Language",
    items: ["Chinese — HSK Level 3."],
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
