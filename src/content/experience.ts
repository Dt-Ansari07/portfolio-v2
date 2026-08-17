export type ExperienceEntry = {
  company: string;
  role: string;
  period: string;
  location: string;
  highlights: string[];
};

export const experience: ExperienceEntry[] = [
  {
    company: "GoMechanic",
    role: "MIS Executive",
    period: "Aug 2025 -- Present",
    location: "Gurugram, India",
    highlights: [
      "Automated 5+ recurring MIS reports using Python (Pandas, NumPy, OpenPyXL, XlsxWriter) and Advanced Excel, reducing manual reporting effort by 30–40% for the operations team.",
      "Managed user access and operational data records for 200+ service partners and internal users, maintaining high data accuracy across operational systems.",
      "Supported workshop mapping and service buddy allocation by analyzing operational datasets, enabling accurate resource planning across partner garages.",
      "Prepared operational reports and performance summaries to support daily monitoring, MIS reporting, and business decision-making.",
      "Collaborated with cross-functional teams to identify and resolve data discrepancies, reducing reporting errors and improving data integrity.",
    ],
  },
  {
    company: "CoretechInfo",
    role: "Junior Developer – Intern",
    period: "May 2025 -- Aug 2025",
    location: "Rohini, India",
    highlights: [
      "Developed and deployed responsive web features using HTML, CSS, and Laravel for 3 live client projects, including a streaming platform and college website.",
      "Contributed to an inventory management CRM module, gaining practical exposure to backend systems, data workflows, and application development.",
    ],
  },
];

export type EducationEntry = {
  institution: string;
  credential: string;
  period: string;
  location: string;
  detail?: string;
};

export const education: EducationEntry[] = [
  {
    institution: "Indira Gandhi National Open University (IGNOU)",
    credential: "MBA – Financial Management",
    period: "In Progress",
    location: "India",
  },
  {
    institution: "University of Delhi (School of Open Learning)",
    credential: "Bachelor of Commerce (B.Com)",
    period: "2022 -- 2025",
    location: "New Delhi, India",
  },
];

export const certifications = [
  "Data Science & Analytics Program -- Madrid Software",
  "Data Analysis with Python -- IBM",
  "SQL & Databases -- IBM",
  "Machine Learning with Python -- IBM",
] as const;