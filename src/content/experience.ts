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
    period: "Aug 2025 – Present",
    location: "Gurugram, India",
    highlights: [
      "Prepared and maintained daily/MTD operational MIS reports covering CR-wise conversion, category-wise performance, collections, receivables and lead tracking.",
      "Monitored CR performance, open orders and operational KPIs, identifying pending cases, performance gaps and operational exceptions for management review.",
      "Automated 5+ recurring daily and weekly MIS reports using Python and Advanced Excel, reducing manual reporting effort by 30–40%.",
      "Developed an attendance automation workflow using Advanced Excel to streamline workforce management, support manpower planning and KPI tracking, and reduce month-end attendance discrepancies across 150+ employee records.",
      "Coordinated with service leads and operations teams to validate data, resolve reporting discrepancies, monitor order closures and ensure timely operational follow-ups.",
    ],
  },
  {
    company: "CoretechInfo",
    role: "Junior Developer Intern",
    period: "May 2025 – Aug 2025",
    location: "Rohini, India",
    highlights: [
      "Developed responsive web pages and features using HTML, CSS and Laravel across 3 client projects, contributing to frontend interfaces and backend functionality.",
      "Implemented backend data-handling and validation logic for an inventory management CRM module, improving data integrity and record consistency.",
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
    period: "Pursuing",
    location: "India",
    detail: "Focus areas: Financial Management, Business Operations and Managerial Decision-Making.",
  },
  {
    institution: "University of Delhi – School of Open Learning",
    credential: "Bachelor of Commerce (B.Com)",
    period: "2022 – 2025",
    location: "New Delhi, India",
    detail: "Academic foundation in Accounting, Finance, Business Management and Commerce.",
  },
];

export type Certification = {
  name: string;
  issuer: string;
  period: string;
  detail: string;
};

export const certifications: Certification[] = [
  {
    name: "Data Science & Analytics Program",
    issuer: "Madrid Software",
    period: "2024 – 2025",
    detail:
      "Training covered Python, SQL, EDA, Machine Learning, Business Intelligence, Tableau and Advanced Excel.",
  },
];
