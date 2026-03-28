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
      pros: ["Extensive React experience", "Solid understanding of agentic UI patterns", "Strong open-source contributions"],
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
