import type { Project } from "~/data/types";

export const projects: Project[] = [
  {
    title: "Honours Project: XL-NTA",
    description:
      "Research project applying machine learning to analyse neural activity.",
    url: "https://github.com/tlee08/XL-NTA",
    image: "/honours_CSI_heatmap_2.png",
    alt: "Heatmap visualising neural activity from the XL-NTA honours project",
  },
  {
    title: "Behavysis Pipeline",
    description:
      "ML pipeline for tracking and analysing animal social behaviour in pre-clinical trial video.",
    url: "https://github.com/tlee08/behavysis_pipeline",
    image: "/behavysis_CNN1_test_pcutoffs.png",
    alt: "Plot of prediction cutoffs from the Behavysis behaviour-analysis pipeline",
  },
];
