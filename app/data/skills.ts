import type { SkillGroup } from "~/data/types";

export const skillGroups: SkillGroup[] = [
  {
    category: "Programming",
    items: [
      "Experienced in Python for data-science analysis, ML development, GUI development, server hosting, and process automation.",
      "Proficient in Java, SQL, C, and R.",
      "Currently learning JavaScript, HTML, and CSS.",
    ],
  },
  {
    category: "Mathematics",
    items: [
      "Proficient in statistical, probability, derivatives-pricing, and portfolio-selection theory.",
      "Experienced in data wrangling, data visualisation, and data analysis.",
    ],
  },
  {
    category: "Delivery",
    items: [
      "Led projects spanning data science, ML/DNN development, GUI/UX design, big-data processing, 3D image analysis, cybersecurity, and network-security research.",
      "Adheres to best practices in Git, CI/CD, testing, containerisation, package management, storage and computational optimisation, and API documentation.",
    ],
  },
];

// Tooling shown as icon chips (labels render as plain text where no icon exists).
export const tooling: string[] = ["Python", "R", "Java", "C", "JavaScript", "Git"];
