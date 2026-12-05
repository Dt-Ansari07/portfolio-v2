export type Project = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  bullets: string[];
  stack: string[];
};

/**
 * Projects are taken from the CV only. No repository or demo links are shown:
 * neither project has a verified public URL. Add an optional `repoUrl` here
 * (and render it in Projects.tsx) once a real repository exists.
 */
export const projects: Project[] = [
  {
    slug: "attendance-automation",
    title: "Employee Attendance & Workforce Management Automation",
    category: "Excel Automation · GoMechanic",
    summary:
      "An end-to-end attendance workflow in Power Query that combines daily attendance exports, employee master data, leave registers and weekly-off overrides.",
    bullets: [
      "Automated Present, Absent, Leave, Week Off and LOP classification using rule-based formulas and validation logic.",
      "Flagged late arrivals and attendance discrepancies, supporting workforce compliance monitoring and audit readiness across 150+ employees.",
      "Generated dashboard-ready datasets for manpower planning and KPI tracking.",
      "Reduced month-end attendance disputes and rework by 40–45%.",
    ],
    stack: [
      "Advanced Excel",
      "Power Query",
      "XLOOKUP",
      "Structured Tables",
      "Rule-Based Validation",
    ],
  },
  {
    slug: "netflix-eda",
    title: "Netflix Content Distribution & EDA",
    category: "Exploratory Data Analysis · Dec 2025",
    summary:
      "Analysis of Netflix content distribution by genre, country, release year and ratings.",
    bullets: [
      "Engineered features and analysed content distribution to surface trends and streaming insights.",
      "Designed visual heatmaps and category matrices with Seaborn to uncover localized media patterns across 190+ countries.",
    ],
    stack: ["Python", "Pandas", "NumPy", "Seaborn", "Matplotlib", "WordCloud", "EDA"],
  },
];
