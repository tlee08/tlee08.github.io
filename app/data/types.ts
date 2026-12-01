export type Experience = {
  role: string;
  organisation: string;
  period: string;
  highlights: string[];
};

export type Education = {
  degree: string;
  field: string;
  institution: string;
  period: string;
  result: string;
};

export type SkillGroup = {
  category: string;
  items: string[];
};

export type Project = {
  title: string;
  description: string;
  url: string;
  image: string;
  alt: string;
};

export type Social = {
  label: string;
  url: string;
};
