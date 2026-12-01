import type { Experience } from "~/data/types";

export const experience: Experience[] = [
  {
    role: "Associate Data Scientist",
    organisation: "Commonwealth Bank of Australia",
    period: "February 2025 — Present",
    highlights: [
      "Validated medium- and high-risk AI models (traditional and generative), and set best-practice guidance for model development and governance across the Group.",
      "Designed and built a graph database of the Group's database and table relations to surface duplication and over-complexity, now being deployed to the cloud for staff to use.",
      "Built a standardised, self-service monitoring platform for customer-behaviour models that updates automatically each month.",
    ],
  },
  {
    role: "Machine Learning Research Assistant",
    organisation: "The University of Sydney — Bowen Lab",
    period: "March 2023 — Present",
    highlights: [
      "Collaborating with the Bowen Lab to streamline neuroscience research data analysis.",
      "Built ML pipelines for tracking single- and multi-animal social behaviour in neuroscience research videos, plus a GUI for rapid visual review of tracking outputs.",
      "Created a 3D tissue image-analysis pipeline that quantifies cell density across organ regions, improving accuracy and reproducibility.",
    ],
  },
  {
    role: "Core Assurance Intern",
    organisation: "Ernst & Young Services Pty Ltd",
    period: "January 2023 — February 2023",
    highlights: [
      "Performed year-end financial audits for three industrial-products clients.",
      "Conducted market research for the Oceania Digital Assurance team.",
      "Gained exposure to cybersecurity practices through the EY Advanced Security Center.",
    ],
  },
  {
    role: "Academic Tutor",
    organisation: "St Andrew's College, University of Sydney",
    period: "May 2022 — Present",
    highlights: [
      "Tutored 1st-year Computer Science (introductory Python and Unix).",
      "Tutored 2nd-year Computer Science (data structures and algorithms) and Mathematics (data science, probability, and statistics).",
    ],
  },
  {
    role: "Technical Operations Assistant",
    organisation: "ADAPT Ideations",
    period: "December 2020 — April 2021",
    highlights: [
      "Automated delivery-parcel-tracking device auditing and billing with Python, cutting an 8-hour process to 10 minutes.",
      "Built a custom GUI so non-technical staff could manage the devices themselves.",
    ],
  },
];
