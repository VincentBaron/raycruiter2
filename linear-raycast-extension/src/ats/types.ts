export interface Assessment {
  score: number; // out of 100
  pros: string[];
  cons: string[];
}

export type CandidateStatus = "sourced" | "screening" | "interview" | "offer" | "hired" | "rejected";

export interface Candidate {
  id: string;
  firstName: string;
  lastName: string;
  currentRole: string;
  currentCompany: string;
  location: string;
  email: string;
  assessment: Assessment;
  status: CandidateStatus;
  tags: string[];
  resumeText: string;
  syncedToAts: boolean;
  sourcedAt: string; // ISO date string
  provider: "LinkedIn" | "GitHub" | "Demeter";
}

// Generates robust mock data mimicking a Sourcing tool returning scores and pros/cons
export const mockCandidates: Candidate[] = [
  {
    id: "cand_01",
    firstName: "Sarah",
    lastName: "Connor",
    currentRole: "Lead Security Engineer",
    currentCompany: "Cyberdyne Systems",
    location: "Los Angeles, CA",
    email: "sarah.connor@protonmail.com",
    assessment: {
      score: 95,
      pros: ["Exceptional background in AI security", "Proven leadership skills", "Survives under extreme pressure"],
      cons: ["Occasional gaps in employment history", "Unconventional problem-solving methods"],
    },
    status: "screening",
    tags: ["Security", "Leadership", "AI"],
    resumeText: `# Sarah Connor\n\n**Lead Security Engineer**\n\nCurrently leading the resistance against rogue AI, specializing in hardware disabling and survival tactics. Highly adaptable and driven.`,
    syncedToAts: false,
    sourcedAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
    provider: "LinkedIn",
  },
  {
    id: "cand_02",
    firstName: "John",
    lastName: "Doe",
    currentRole: "Senior Frontend Developer",
    currentCompany: "OpenAI",
    location: "San Francisco, CA (Remote)",
    email: "john.doe@example.com",
    assessment: {
      score: 82,
      pros: [
        "Extensive React experience",
        "Solid understanding of agentic UI patterns",
        "Strong open-source contributions",
      ],
      cons: ["Salary expectations are slightly above budget", "Prefers 100% remote"],
    },
    status: "sourced",
    tags: ["React", "Typescript", "Frontend"],
    resumeText: `# John Doe\n\n**Senior Frontend Developer**\n\n10 years of experience building high-performance web applications using React and Next.js. Passionate about LLM integrations and UX.`,
    syncedToAts: true,
    sourcedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3).toISOString(), // 3 days ago
    provider: "GitHub",
  },
  {
    id: "cand_03",
    firstName: "Alice",
    lastName: "Smith",
    currentRole: "Product Manager",
    currentCompany: "Stripe",
    location: "London, UK",
    email: "alice.smith@example.com",
    assessment: {
      score: 45,
      pros: ["Great product sense", "Familiar with fintech"],
      cons: ["Lacks B2B SaaS experience", "Did not meet required technical baseline in screening"],
    },
    status: "rejected",
    tags: ["Product", "Fintech"],
    resumeText: `# Alice Smith\n\n**Product Manager**\n\nProduct manager with 5 years experience in fintech, focusing on user onboarding flows and conversion rate optimization.`,
    syncedToAts: true,
    sourcedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10).toISOString(), // 10 days ago
    provider: "LinkedIn",
  },
];

export interface MantikLead {
  company_id: string;
  company_name: string;
  company_sectors?: string;
  company_size?: string;
  hq_location?: string;
  company_website?: string;
  company_description?: string;
  company_linkedin?: string;
  job_offer_title?: string;
  job_offer_description?: string;
  job_offer_location?: string;
  job_creation_date?: string;
  job_offer_source?: string;
  job_offer_url?: string;
  lead_location?: string;
  lead_first_name?: string;
  lead_last_name?: string;
  lead_job_title?: string;
  lead_email?: string;
  lead_email_status?: string;
  lead_linkedin?: string;
  lead_icebreaker?: string;
}

export const mockLeads: MantikLead[] = [
  {
    company_id: "16e121a8-f690-48f6-90ff-91e374841188",
    company_name: "LockSelf",
    company_sectors: "cybersecurity,software,data management",
    company_size: "51-100",
    hq_location: "Paris (France)",
    company_website: "https://lockself.com",
    company_linkedin: "https://www.linkedin.com/company/lockself",
    job_offer_title: "Senior Développeur Mobile - React Native",
    job_offer_location: "Clichy (France)",
    job_creation_date: "2026-03-20T20:00:03.945971+00:00",
    job_offer_source: "linkedin",
    job_offer_url: "https://www.linkedin.com/jobs/view/4388348368",
    lead_first_name: "Doula",
    lead_last_name: "Amari",
    lead_job_title: "Responsable des Ressources Humaines",
    lead_email: "doula.amari@mooncard.co",
    lead_email_status: "ok",
    lead_linkedin: "https://www.linkedin.com/in/doula-amari-36888b91",
    lead_icebreaker:
      "Je vois votre offre de Senior Développeur Mobile - React Native sur LinkedIn, est-ce que la maintenance d’applications existantes est un défi pour vous ?",
  },
  {
    company_id: "0d52ed75-8500-401e-ac63-7dcb95fa27eb",
    company_name: "Shares App Limited ",
    company_sectors: "software development,financial services,fintech",
    company_size: "51-200",
    hq_location: "Paris (France)",
    job_offer_title: "Node/Typescript/SQL Backend engineer",
    job_offer_location: "Paris (France)",
    job_creation_date: "2026-03-25T17:04:07.821545+00:00",
    job_offer_source: "linkedin",
    lead_first_name: "François",
    lead_last_name: "Ruty",
    lead_job_title: "CTO and Cofounder",
    lead_email: "fruty@shares.io",
    lead_email_status: "ok",
    lead_icebreaker:
      "Je vois votre offre de Backend engineer sur LinkedIn, vous avez déjà trouvé des profils qui jonglent entre Node.js, Typescript et SQL ?",
  },
  {
    company_id: "013f6e1d-02e9-4f88-b0dc-b19e2205507b",
    company_name: "Quobly",
    company_sectors: "quantum computing,semiconductor",
    company_size: "11-50",
    hq_location: "Grenoble (France)",
    job_offer_title: "Tech Lead – Analog and Mixed-Signal (AMS) IC Design",
    job_offer_location: "Grenoble (France)",
    job_creation_date: "2026-03-26T09:04:40.466329+00:00",
    job_offer_source: "linkedin",
    lead_first_name: "Karine",
    lead_last_name: "Spagnoli",
    lead_job_title: "Spécialiste Senior en Acquisition de Talents",
    lead_email: "kspagnoli@ms-69.fr",
    lead_email_status: "risky",
    lead_icebreaker:
      "Je vois votre offre de Tech Lead sur LinkedIn, vous avez déjà trouvé des profils qui ont une expérience en conception de circuits ?",
  },
];
