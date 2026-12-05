/**
 * Single source of truth for identity/contact content.
 * Every claim here must be traceable to the latest CV (Zulfiqar_Ansari_MIS.pdf).
 */
export const profile = {
  name: "Zulfiqar Ansari",
  title: "MIS Executive | Data Analyst | Reporting Automation",
  tagline:
    "MIS Executive with 1+ year of experience in operational reporting, data management and reporting automation at GoMechanic. I work with Advanced Excel, Python, SQL fundamentals and Tableau to automate recurring reports, improve data quality and support operational decision-making.",
  taglineSecondary:
    "I also have hands-on web development experience with HTML, CSS and Laravel, and I am currently pursuing an MBA in Financial Management from IGNOU.",
  location: "New Delhi, India",
  email: "zulfiqarhussain7777@gmail.com",
  phoneDisplay: "+91 88825 04013",
  links: {
    linkedin: "https://linkedin.com/in/zulfiqar-ansari",
    github: "https://github.com/Dt-Ansari07",
    resumePdf: "/resume/Zulfiqar_Ansari_Resume.pdf",
  },
  summary:
    "MIS Executive with 1+ year of experience in operational reporting, data management and reporting automation at GoMechanic. Skilled in Advanced Excel, Python, SQL fundamentals and Tableau, with hands-on experience automating 5+ recurring MIS reports and building workforce attendance automation workflows covering 250+ employees (Pan India). Currently pursuing an MBA in Financial Management from IGNOU, with a strong interest in data-driven business analysis and operational decision-making.",
} as const;

/** Headline tiles. Each figure comes from the CV; the detailed bullets keep their own 150+ qualification. */
export const kpiStats = [
  { cell: "A1", label: "Recurring MIS reports automated", value: "5+", unit: "" },
  { cell: "B1", label: "Reduction in manual reporting effort", value: "30–40", unit: "%" },
  {
    cell: "C1",
    label: "Employees covered by the workforce automation workflow",
    value: "250+",
    unit: "",
  },
  { cell: "D1", label: "Reduction in attendance disputes and rework", value: "40–45", unit: "%" },
] as const;
