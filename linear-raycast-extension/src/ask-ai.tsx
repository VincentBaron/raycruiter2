import { List, ActionPanel, Action, Icon, LocalStorage, showToast, Toast } from "@raycast/api";
import { useState, useEffect } from "react";

import CandidateListItem from "./ats/CandidateListItem";
import LeadListItem from "./ats/LeadListItem";
import { Candidate, MantikLead } from "./ats/types";
import { JemmoClient } from "./clients/jemmo_client";

export default function AskAi() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [searchType, setSearchType] = useState<"candidates" | "leads">("candidates");

  const [candidateResults, setCandidateResults] = useState<Candidate[] | null>(null);
  const [leadResults, setLeadResults] = useState<MantikLead[] | null>(null);
  const [rawPayload, setRawPayload] = useState<Record<string, unknown> | null>(null);
  const [currentMatchId, setCurrentMatchId] = useState<string | null>(null);

  const [dummyResults, setDummyResults] = useState<Candidate[] | null>(null);
  const [loadingPhase, setLoadingPhase] = useState(0);

  const handleSearch = async () => {
    if (!query) return;
    setLoading(true);
    setCandidateResults(null);
    setLeadResults(null);
    setRawPayload(null);
    setCurrentMatchId(null);
    setDummyResults(null);
    setLoadingPhase(0);

    try {
      if (searchType === "candidates") {
        const apiUrl = "https://api.jemmo.io";
        const apiKey = await LocalStorage.getItem<string>("jemmo_apiKey");

        if (!apiKey) {
          showToast(Toast.Style.Failure, "Jemmo API Key Missing", "Configure it in the Integrations command.");
          setLoading(false);
          return;
        }

        const client = new JemmoClient(apiUrl, apiKey);
        const matchId = await client.createSearch(`raycast-${Date.now()}`, {
          vacancy: {
            title: "Raycast Sourcing",
            description: query,
            salary: 0,
            salary_max: 0,
          },
        });

        if (matchId) {
          setCurrentMatchId(matchId);
        } else {
          throw new Error("No match_id returned");
        }
      } else {
        const apiUrl = await LocalStorage.getItem<string>("mantik_apiUrl");
        const apiKey = await LocalStorage.getItem<string>("mantik_apiKey");

        if (!apiUrl || !apiKey) {
          showToast(Toast.Style.Failure, "Mantik Not Configured", "Configure it in the Integrations command.");
          setLoading(false);
          return;
        }

        const res = await fetch(`${apiUrl}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${apiKey}`,
          },
          body: JSON.stringify({ query }),
        });

        const data = (await res.json()) as Record<string, unknown>;
        setRawPayload(data);
        setLeadResults(mapMantikToLeads(data));
        setLoading(false);
      }
    } catch (err) {
      console.error(err);
      showToast(Toast.Style.Failure, "Search Failed", String(err));
      setLoading(false);
    }
  };

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (loading && currentMatchId && searchType === "candidates") {
      interval = setInterval(async () => {
        try {
          const apiUrl = "https://api.jemmo.io";
          const apiKey = await LocalStorage.getItem<string>("jemmo_apiKey");

          if (!apiKey) return;

          const client = new JemmoClient(apiUrl, apiKey);
          const data = await client.getMatchResults(currentMatchId);
          console.log(`[Ask AI] Jemmo poll response status: ${data.status}`);

          if (data.status === "completed") {
            console.log(`[Ask AI] Jemmo search completed! Mapping talents to UI.`);
            setRawPayload(data);
            const candidates = mapJemmoToCandidates(data);
            setCandidateResults(candidates);
            setLoading(false);
            setCurrentMatchId(null);
          }
        } catch (err) {
          console.error(`[Ask AI] Polling error:`, err);
        }
      }, 2500);
    }
    return () => clearInterval(interval);
  }, [loading, currentMatchId, searchType]);

  useEffect(() => {
    let animInterval: NodeJS.Timeout;
    if (loading && searchType === "candidates") {
      setDummyResults([]);
      setLoadingPhase(0);

      animInterval = setInterval(() => {
        setLoadingPhase((p) => (p + 1) % AI_LOADING_PHRASES.length);
        setDummyResults((prev) => {
          if (!prev) return [];

          let nextArr = [...prev];

          // Increment scores of existing ones
          nextArr = nextArr.map((c) => ({
            ...c,
            assessment: {
              ...c.assessment,
              score: Math.min(99, c.assessment.score + Math.floor(Math.random() * 8) + 2),
            },
          }));

          // Add a new random candidate from the pool progressively
          if (nextArr.length < DUMMY_CANDIDATES.length) {
            const unadded = DUMMY_CANDIDATES.filter((dc) => !nextArr.find((c) => c.id === dc.id));
            if (unadded.length > 0) {
              const nextC = unadded[0];
              nextArr.push({
                ...nextC,
                assessment: { ...nextC.assessment, score: Math.floor(Math.random() * 10) + 60 },
              });
            }
          }

          return nextArr.sort((a, b) => b.assessment.score - a.assessment.score);
        });
      }, 1200);
    } else {
      setDummyResults(null);
    }
    return () => clearInterval(animInterval);
  }, [loading, searchType]);

  const dropDown = (
    <List.Dropdown
      tooltip="Select Search Type"
      onChange={(newValue) => {
        setSearchType(newValue as "candidates" | "leads");
        setCandidateResults(null);
        setLeadResults(null);
        setRawPayload(null);
        setQuery("");
      }}
    >
      <List.Dropdown.Item title="Source Candidates (Jemmo)" value="candidates" icon={Icon.Person} />
      <List.Dropdown.Item title="Source Leads (Mantik)" value="leads" icon={Icon.Building} />
    </List.Dropdown>
  );

  return (
    <List
      isLoading={loading}
      searchBarPlaceholder={
        searchType === "candidates"
          ? "Find me senior developers in Paris who match the 'React Dev' job..."
          : "Find me startups in Paris looking for React Native Developers..."
      }
      onSearchTextChange={setQuery}
      searchBarAccessory={dropDown}
      actions={
        <ActionPanel>
          <Action title="Analyze Query" icon={Icon.Stars} onAction={handleSearch} />
          {rawPayload && (
            <Action.CopyToClipboard
              title="Copy JSON Payload to Clipboard"
              content={JSON.stringify(rawPayload, null, 2)}
              shortcut={{ modifiers: ["cmd", "shift"], key: "c" }}
            />
          )}
        </ActionPanel>
      }
    >
      {!candidateResults && !leadResults && !loading && (
        <List.EmptyView
          title="Ask AI Hub"
          description={`Type a conversational query and hit Enter to source ${searchType}. The AI will parse your query.`}
          icon={Icon.Message}
        />
      )}

      {loading && dummyResults && dummyResults.length === 0 && searchType === "candidates" && (
        <List.EmptyView
          title="Routing Source Parameters..."
          description={`🤖 AI Phase: ${AI_LOADING_PHRASES[loadingPhase]}`}
          icon={Icon.Stars}
        />
      )}

      {loading && dummyResults && dummyResults.length > 0 && searchType === "candidates" && (
        <List.Section title={`🤖 AI Phase: ${AI_LOADING_PHRASES[loadingPhase]}`}>
          {dummyResults.map((candidate) => (
            <CandidateListItem key={candidate.id} candidate={candidate} />
          ))}
        </List.Section>
      )}

      {candidateResults && !loading && (
        <List.Section title={`🤖 AI Router found ${candidateResults.length} candidates`}>
          {candidateResults.map((candidate) => (
            <CandidateListItem key={candidate.id} candidate={candidate} />
          ))}
        </List.Section>
      )}

      {leadResults && (
        <List.Section title={`🏢 AI Router found ${leadResults.length} leads`}>
          {leadResults.map((lead) => (
            <LeadListItem key={lead.company_id} lead={lead} />
          ))}
        </List.Section>
      )}
    </List>
  );
}

function mapJemmoToCandidates(jemmoPayload: Record<string, unknown>): Candidate[] {
  try {
    if (!jemmoPayload || !Array.isArray(jemmoPayload.talents)) {
      console.log("[Ask AI] No talents array found in jemmo payload", jemmoPayload);
      return [];
    }

    return jemmoPayload.talents.map((tItem: unknown) => {
      const t = (tItem || {}) as Record<string, unknown>;
      const talent = (t.talent || {}) as Record<string, unknown>;
      const experiences = Array.isArray(talent.experiences) ? talent.experiences : [];
      const currentExp = (experiences.length > 0 ? experiences[0] : {}) as Record<string, unknown>;

      const justification = (t.justification || {}) as Record<string, unknown>;
      const rawPros = Array.isArray(justification.pros) ? justification.pros : [];
      const rawCons = Array.isArray(justification.cons) ? justification.cons : [];

      const pros = rawPros.map((pItem: unknown) => {
        const p = (pItem || {}) as Record<string, unknown>;
        return `${(p.title as string) || ""}: ${(p.description as string) || ""}`;
      });
      const cons = rawCons.map((cItem: unknown) => {
        const c = (cItem || {}) as Record<string, unknown>;
        return `${(c.title as string) || ""}: ${(c.description as string) || ""}`;
      });

      return {
        id: (t.talent_id as string) || Math.random().toString(),
        firstName: (talent.first_name as string) || "Unknown",
        lastName: (talent.last_name as string) || "",
        currentRole: (talent.title as string) || (currentExp.title as string) || "Unknown Role",
        currentCompany: (currentExp.company as string) || "Unknown Company",
        location: (currentExp.location as string) || "Unknown Location",
        email: (talent.email as string) || "",
        assessment: {
          score: (t.match_score as number) || 0,
          pros: pros,
          cons: cons,
        },
        status: "sourced",
        tags: [],
        resumeText: (talent.description as string) || (currentExp.description as string) || "",
        syncedToAts: false,
        sourcedAt: (jemmoPayload.created_at as string) || new Date().toISOString(),
        provider: "Demeter",
      };
    });
  } catch (err) {
    console.error("[Ask AI] Failed to map candidates", err);
    return [];
  }
}

function mapMantikToLeads(mantikPayload: Record<string, unknown>): MantikLead[] {
  // If the mock payload directly returns {"leads": [...] }
  if (mantikPayload.leads && Array.isArray(mantikPayload.leads)) {
    return mantikPayload.leads as unknown as MantikLead[];
  }
  // If we just get an array directly
  if (Array.isArray(mantikPayload)) {
    return mantikPayload as unknown as MantikLead[];
  }
  return [];
}

const DUMMY_CANDIDATES: Candidate[] = [
  {
    id: "dummy-sophie",
    firstName: "Sophie",
    lastName: "Chanier",
    currentRole: "Ex-Associate Director",
    currentCompany: "Badenoch & Clark",
    location: "Geneva",
    email: "",
    assessment: { score: 10, pros: [], cons: [] },
    status: "sourced",
    tags: [],
    resumeText: "",
    syncedToAts: false,
    sourcedAt: new Date().toISOString(),
    provider: "Demeter",
  },
  {
    id: "dummy-annie",
    firstName: "Annie",
    lastName: "Rousselle",
    currentRole: "Consultante en Recrutement",
    currentCompany: "NOUVELLES TRAJECTOIRES",
    location: "Région de Paris",
    email: "",
    assessment: { score: 10, pros: [], cons: [] },
    status: "sourced",
    tags: [],
    resumeText: "",
    syncedToAts: false,
    sourcedAt: new Date().toISOString(),
    provider: "Demeter",
  },
  {
    id: "dummy-sebastien",
    firstName: "Sébastien",
    lastName: "Large",
    currentRole: "Managing Partner",
    currentCompany: "CDG Conseil",
    location: "Lyon",
    email: "",
    assessment: { score: 10, pros: [], cons: [] },
    status: "sourced",
    tags: [],
    resumeText: "",
    syncedToAts: false,
    sourcedAt: new Date().toISOString(),
    provider: "Demeter",
  },
  {
    id: "dummy-eugenie",
    firstName: "Eugénie",
    lastName: "Somboon",
    currentRole: "ASSISTANTE RH",
    currentCompany: "ONSA GROUP",
    location: "France",
    email: "",
    assessment: { score: 10, pros: [], cons: [] },
    status: "sourced",
    tags: [],
    resumeText: "",
    syncedToAts: false,
    sourcedAt: new Date().toISOString(),
    provider: "Demeter",
  },
  {
    id: "dummy-jacky",
    firstName: "Jacky",
    lastName: "Benabou",
    currentRole: "CEO & HR Expert",
    currentCompany: "Suxeedis",
    location: "France",
    email: "",
    assessment: { score: 10, pros: [], cons: [] },
    status: "sourced",
    tags: [],
    resumeText: "",
    syncedToAts: false,
    sourcedAt: new Date().toISOString(),
    provider: "Demeter",
  },
];

const AI_LOADING_PHRASES = [
  "Initializing vector database search...",
  "Running semantic analysis on 250,000 profiles...",
  "Computing cross-compatibility justifications...",
  "Re-ranking candidates based on culture fit...",
  "Applying LLM penalization constraints...",
  "Finalizing match scores...",
];
