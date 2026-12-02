import type { Project } from "~/data/types";

export const projects: Project[] = [
  {
    title: "Honours Project: XL-NTA",
    description:
      "Research project applying machine learning to infer user-viewed content from WiFi Channel State Information (CSI) and packet metadata.",
    url: "https://github.com/tlee08/XL-NTA",
    image: "/honours_CSI_heatmap_2.png",
    alt: "Heatmap visualising WiFi channel state information from the XL-NTA honours project",
    tags: ["WiFi networking", "ML"],
  },
  {
    title: "Behavysis Pipeline",
    description:
      "ML pipeline for tracking and analysing animal social behaviour in pre-clinical trial video.",
    url: "https://github.com/tlee08/behavysis_pipeline",
    image: "/behavysis_CNN1_test_pcutoffs.png",
    alt: "Plot of prediction cutoffs from the Behavysis behaviour-analysis pipeline",
    tags: ["Computer vision", "Time-series ML"],
  },
  {
    title: "CellCounter",
    description:
      "Automated cFos cell counting and brain-region mapping for whole-brain microscopy, registering ~90 GB images to the Allen Mouse Brain Atlas.",
    url: "https://github.com/tlee08/cellcounter",
    image: "/cellcounter.png",
    alt: "CellCounter documentation showing the pipeline from TIFF images through cell detection and registration to region mapping",
    tags: [
      "GPU-accelerated processing",
      "Chunking & parallel processing",
      "Image processing",
    ],
  },
  {
    title: "Newser",
    description:
      "Daily news quiz app that generates fresh questions from live news with an LLM, refreshed automatically each morning by a scheduled job.",
    url: "https://newser-kappa.vercel.app/",
    image: "/newser.png",
    alt: "Newser daily news quiz app showing a multiple-choice question and topic tabs",
    tags: ["GenAI", "Daily automated CI/CD"],
  },
];
