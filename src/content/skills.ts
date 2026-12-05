export type SkillGroup = {
  group: string;
  cellPrefix: string;
  items: string[];
};

/** Grouped by practical capability; every item is listed in the CV or its project/experience bullets. */
export const skillGroups: SkillGroup[] = [
  {
    group: "Advanced Excel & Reporting",
    cellPrefix: "A",
    items: [
      "Advanced Excel",
      "XLOOKUP",
      "VLOOKUP",
      "Pivot Tables",
      "Power Query",
      "Structured Tables",
      "Data Cleaning",
      "Operational MIS Reporting",
    ],
  },
  {
    group: "Programming & Automation",
    cellPrefix: "B",
    items: ["Python", "Pandas", "NumPy", "Python Automation", "Jupyter Notebook"],
  },
  {
    group: "Data Analysis & Visualization",
    cellPrefix: "C",
    items: [
      "Tableau",
      "Matplotlib",
      "Seaborn",
      "Exploratory Data Analysis (EDA)",
      "Data Visualization",
    ],
  },
  {
    group: "Databases",
    cellPrefix: "D",
    items: ["SQL – Basic Understanding"],
  },
  {
    group: "Development",
    cellPrefix: "E",
    items: [
      "HTML",
      "CSS",
      "Laravel",
      "GitHub",
      "Backend Data Handling",
      "Data Validation",
    ],
  },
];
