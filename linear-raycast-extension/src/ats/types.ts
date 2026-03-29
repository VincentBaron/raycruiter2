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
