/* All site copy and data. Facts come from the owner: edit them here, not in the JSX. */

export const profile = {
  name: "James Matthew C. Garcia",
  shortName: "James Garcia",
  email: "jamesgarcia862@gmail.com",
  location: "Cebu City, Philippines",
  github: "https://github.com/Jamesheytz2315",
  linkedin: "https://www.linkedin.com/in/james-matthew-garcia-b189b5379/",
  resume: "/resume/James-Garcia-Resume.pdf",
};

export const skills = [
  { label: "Core stack", items: ["Laravel", "PHP", "Vue.js", "MySQL", "Docker"] },
  { label: "Languages", items: ["JavaScript", "TypeScript", "Python", "Java", "C"] },
  { label: "Web", items: ["React", "Next.js", "Tailwind CSS", "HTML", "CSS", "REST API development", "Streamlit"] },
  { label: "Data and auth", items: ["PostgreSQL", "Prisma", "Eloquent ORM", "NextAuth"] },
  { label: "Machine learning", items: ["Scikit-learn", "Pandas", "NumPy", "Matplotlib", "Seaborn", "K-Means clustering", "Logistic regression"] },
  { label: "Tools", items: ["Git", "GitHub", "GitLab", "Nginx", "Railway", "Vercel", "Jupyter Notebook", "Claude AI"] },
];

export const thesisStack = ["Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Seaborn", "Streamlit", "Jupyter Notebook", "GitHub"];

export const ojtStack = ["Laravel", "PHP", "Vue.js", "MySQL", "Docker", "JavaScript", "Tailwind CSS", "REST API development", "Eloquent ORM", "Git", "GitLab", "Nginx", "Claude AI"];

/* Where each skill was used, for the Skills filter. Skills missing here and in skillNotes render as plain text, not buttons. */
export const skillUse = [
  { label: "OJT, Construction ERP", items: ojtStack },
  { label: "Client websites", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma", "NextAuth", "Git", "GitHub", "Railway"] },
  { label: "ML thesis", items: [...thesisStack, "K-Means clustering", "Logistic regression"] },
  { label: "This portfolio", items: ["React", "TypeScript", "Tailwind CSS", "HTML", "CSS", "Git", "GitHub", "Vercel"] },
];

/* Skills learned outside the projects above. Reads on from the skill name: "Java learned in school". */
export const skillNotes: Record<string, string> = {
  C: "learned in school: memory allocation, data structures and algorithms",
  Java: "learned in school",
};

export type Certificate = {
  src: string;
  alt: string;
  width: number;
  height: number;
  title: string;
  caption: string;
  linkLabel: string;
};

export const ojtCertificate: Certificate = {
  src: "/images/certificates/ojt-certificate.webp",
  alt: "Certificate of completion from ITECH-RAR Solutions, Inc. awarded to James Matthew C. Garcia for 300 hours of internship, March 5 to June 22, 2026",
  width: 1600,
  height: 1242,
  title: "Certificate of completion",
  caption: "300 hours of internship, March 5 to June 22, 2026.",
  linkLabel: "View certificate",
};

export const diploma: Certificate = {
  src: "/images/certificates/usc-diploma.webp",
  alt: "University of San Carlos diploma granting James Matthew Creer Garcia the degree of Bachelor of Science in Computer Science, given at Cebu City on May 26, 2026",
  width: 1400,
  height: 1075,
  title: "Diploma",
  caption: "Bachelor of Science in Computer Science, University of San Carlos. Given at Cebu City, May 26, 2026.",
  linkLabel: "View diploma",
};

export const ojtGroups = [
  {
    heading: "What I built",
    rows: [
      ["Procurement module", "Built Purchase Request (PR) and Purchase Order (PO) workflows, including creation, editing, status tracking, and PO generation from approved requests, plus supplier management."],
      ["BOM import", "Implemented Excel-based Bill of Materials imports for materials and services, with row validation before saving to the database."],
      ["Access control and calendar", "Restricted features and actions across modules by user role and authority. Built calendar event and notes management features."],
    ],
  },
  {
    heading: "How I worked",
    rows: [
      ["Database and API", "Designed MySQL tables with Laravel migrations and wrote Eloquent/SQL queries for filtering, searching, and status tracking. Built Laravel controllers, routes, validation and REST API endpoints."],
      ["Frontend and tooling", "Built Vue.js components styled with Tailwind CSS. Ran Laravel, MySQL and Nginx in Docker and used Git/GitLab."],
      ["AI-assisted development", "Used Claude AI and agentic coding workflows for code generation, codebase analysis, debugging, and implementation planning."],
    ],
  },
];

export const thesis = {
  heading: "A machine learning thesis that reads stress levels from daily habits",
  title: "Clustering & Classification of Lifestyle Habits for Identifying Stress Levels",
  body: "Combined K-Means clustering and Multinomial Logistic Regression to analyze seven lifestyle factors and classify stress levels into Low, Medium and High.",
  accuracy: "93.24%",
  auc: "above 0.95",
  summary: "Prototype app: enter seven daily habits to get a predicted stress level, a lifestyle cluster, the top contributing factors and personalized recommendations.",
  shots: [
    {
      label: "Input",
      caption: "Daily habits form: sleep, social media, work, physical activity, diet, smoking and alcohol.",
      image: { src: "/images/projects/thesis-input.webp", width: 911, height: 1182, alt: "Stress Level Predictor form with sliders for sleep, social media, work and physical activity hours, and menus for diet quality, smoking and alcohol" },
    },
    {
      label: "Results",
      caption: "Predicted stress level, lifestyle cluster and ranked contributing factors.",
      image: { src: "/images/projects/thesis-results.webp", width: 885, height: 1223, alt: "Results screen showing a Medium predicted stress level, the Balanced Lifestyle cluster, and three ranked contributing factors with research citations" },
    },
    {
      label: "Recommendations",
      caption: "Positive habits already in place and prioritized recommendations, with research citations.",
      image: { src: "/images/projects/thesis-recommendations.webp", width: 787, height: 1118, alt: "Positive habits list and three priority recommendations with research citations" },
    },
  ],
};

/* A long page capture. The device screens scroll it; its first screenful is what still views show. */
export type Capture = { src: string; width: number; height: number; alt: string };

export type WebProject = {
  title: string;
  place: string;
  url: string;
  summary: string;
  features?: string[];
  stack?: string[];
  status?: string;
  linkLabel?: string;
  desktop: Capture;
  phone?: Capture;
};

export const webProjectsIntro = "Co-developed two live venue websites using a shared booking platform, contributing to both frontend and backend development.";

export const webStack = ["Next.js 14", "React 18", "TypeScript", "Prisma", "PostgreSQL", "Tailwind CSS", "NextAuth", "Railway"];

export const webProjects: WebProject[] = [
  {
    title: "Picklers Ridge",
    place: "Mandaue City, Cebu",
    url: "https://picklersridge.com",
    summary: "Court-booking website for an indoor pickleball venue with four courts and a café. Players pick court-hours on a live schedule and pay by QR Ph. Staff run bookings, payment checks, the calendar and reports from an admin console.",
    features: ["Live court schedule", "QR Ph payments", "Admin console", "Open Play rotation board", "Desk store", "3+1 hour offers"],
    desktop: { src: "/images/projects/picklers-ridge-desktop.webp", width: 1440, height: 2638, alt: "Picklers Ridge home page with the venue hero, Open Play sessions and court layout" },
    phone: { src: "/images/projects/picklers-ridge-phone.webp", width: 600, height: 1906, alt: "Picklers Ridge booking page on a phone, with open court-hours and prices" },
  },
  {
    title: "TWC Pickleball Court",
    place: "Liloan, Cebu",
    url: "https://twcpickleballcourt.com",
    summary: "Court-booking website for an open-air venue with three LED-lit courts. Same booking and payment flow, plus rain handling: staff mark lost hours and players get vouchers to rebook.",
    features: ["Live court schedule", "QR Ph payments", "Rain vouchers", "Open Play and tournaments", "Admin console", "Sales reports"],
    desktop: { src: "/images/projects/twc-desktop.webp", width: 1440, height: 2186, alt: "TWC Pickleball Court home page with the venue hero, facilities and opening hours" },
    phone: { src: "/images/projects/twc-phone.webp", width: 600, height: 1958, alt: "TWC Pickleball Court booking page on a phone, with open and booked court-hours" },
  },
];

export const ongoingIntro = "Demo websites I'm designing and building solo, based on two Cebu businesses. Both are still in progress and are not the businesses' official sites.";

export const ongoingProjects: WebProject[] = [
  {
    title: "Nadine Optical",
    place: "Eye clinic, Lahug, Cebu City",
    url: "https://nadine-optical.vercel.app",
    status: "Solo demo, in progress",
    linkLabel: "View demo",
    summary: "Front-end demo with a photo hero, services, a five-step eye-exam booking form and a staff page for bookings and messages. Booking rules live in one module covered by 16 unit tests.",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Vitest", "Vercel"],
    desktop: { src: "/images/projects/nadine-optical-desktop.webp", width: 1280, height: 2276, alt: "Nadine Optical demo home page with a clinic photo, the headline Expert eye care, within your budget, and a wall of frames" },
  },
  {
    title: "Chocolate Cakes by Nicole",
    place: "Bakery with ten branches across Cebu",
    url: "https://chocolate-cakes-by-nicole.vercel.app",
    status: "Solo demo, in progress",
    linkLabel: "View demo",
    summary: "One-page site with the signature cake, the menu, the bakery's SunStar Best of Cebu awards, how to order and a branch list with call and text buttons. Every fact on the page cites its source.",
    stack: ["JavaScript", "Vite", "CSS", "Schema.org", "Vercel"],
    desktop: { src: "/images/projects/chocolate-cakes-desktop.webp", width: 1280, height: 2542, alt: "Chocolate Cakes by Nicole demo home page with the bakery name over a dark chocolate cake photo, then the signature cake" },
  },
];

export const philnitsPassers: Certificate = {
  src: "/images/certificates/philnits-fe-passers.webp",
  alt: "University of San Carlos official list of PM passers of the Fundamental Information Technology Engineers (FE) exam, with Garcia, James Matthew Creer highlighted",
  width: 1000,
  height: 1000,
  title: "PhilNITS FE exam, PM passers",
  caption: "Official list of University of San Carlos passers, 2025.",
  linkLabel: "View passer list",
};

export const datacampCertificate: Certificate = {
  src: "/images/certificates/datacamp-associate-data-analyst.webp",
  alt: "DataCamp certificate confirming that James Matthew Garcia has been certified as an Associate Data Analyst, certified on May 31, 2024, certificate ID DAA0018563657408",
  width: 1098,
  height: 630,
  title: "DataCamp Associate Data Analyst",
  caption: "Certified on May 31, 2024. Certificate ID DAA0018563657408.",
  linkLabel: "View certificate",
};

export const certifications: { title: string; year: string; proof?: Certificate }[] = [
  { title: "DataCamp: Associate Data Analyst", year: "2024", proof: datacampCertificate },
  { title: "PhilNITS: Half passer", year: "2025", proof: philnitsPassers },
];

export const aboutLead =
  "I'm a Computer Science graduate from the University of San Carlos. I build web applications end to end: Laravel and Vue.js during my 300-hour internship, and Next.js with PostgreSQL on two live court-booking sites. My focus is full-stack web development. I use AI coding tools in my daily workflow.";

export const aboutFacts = [
  ["Based in", profile.location],
  ["Open to", "New roles and projects"],
  ["Languages", "English, Filipino"],
  ["Focus", "Full-stack web development"],
];

export const interests = [
  ["Music", "Usually something playing while I work."],
  ["Fitness", "Training keeps me disciplined and focused."],
  ["Flag football", "I like the speed, teamwork and quick decisions."],
  ["Games", "Where I unwind and solve problems."],
];
