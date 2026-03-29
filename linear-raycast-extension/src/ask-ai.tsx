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

  const [loadingPhase, setLoadingPhase] = useState(0);
  const [pastMatches, setPastMatches] = useState<Record<string, unknown>[] | null>(null);

  const handleSearch = async () => {
    if (!query) return;
    setLoading(true);
    setCandidateResults(null);
    setLeadResults(null);
    setRawPayload(null);
    setCurrentMatchId(null);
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
        const matchId = await client.createSearch(query);

        if (matchId) {
          setCurrentMatchId(matchId);

          // Save search locally
          const saved = await LocalStorage.getItem<string>("past_jemmo_searches");
          const past = saved ? JSON.parse(saved) : [];
          const newMatch = {
            match_id: matchId,
            criteria: { description: query },
            created_at: new Date().toISOString(),
            status: "searching",
            talents: [],
          };

          // Only add if not already in history (deduplication)
          const distinctPast = past.filter((p: Record<string, unknown>) => p.match_id !== matchId);
          distinctPast.unshift(newMatch);

          const limitedPast = distinctPast.slice(0, 15);
          await LocalStorage.setItem("past_jemmo_searches", JSON.stringify(limitedPast));
          setPastMatches(limitedPast);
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
            const saved = await LocalStorage.getItem<string>("past_jemmo_searches");
            if (saved) {
              const past = JSON.parse(saved);
              const idx = past.findIndex((p: Record<string, unknown>) => p.match_id === currentMatchId);
              if (idx > -1) {
                past[idx].status = "completed";
                past[idx].talents = Array.isArray(data.talents) ? data.talents : [];
                await LocalStorage.setItem("past_jemmo_searches", JSON.stringify(past));
                setPastMatches(past);
              }
            }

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
      }, 5000); // Polling reduced to every 5s per user feedback
    }
    return () => clearInterval(interval);
  }, [loading, currentMatchId, searchType]);

  useEffect(() => {
    let animInterval: NodeJS.Timeout;
    if (loading && searchType === "candidates") {
      setLoadingPhase(0);

      animInterval = setInterval(() => {
        setLoadingPhase((p) => (p + 1) % AI_LOADING_PHRASES.length);
      }, 3000); // Animation slowed down to 3s per text
    }
    return () => clearInterval(animInterval);
  }, [loading, searchType]);

  useEffect(() => {
    async function loadPastMatches() {
      if (searchType !== "candidates") return;
      try {
        const saved = await LocalStorage.getItem<string>("past_jemmo_searches");
        const matchesArray = saved ? JSON.parse(saved) : [];
        setPastMatches(matchesArray);
      } catch (err) {
        console.error("Failed to load past matches from local storage:", err);
      }
    }
    loadPastMatches();
  }, [searchType, candidateResults]); // Refresh when candidateResults change (new search completes)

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
      {!candidateResults && !leadResults && !loading && (!pastMatches || pastMatches.length === 0) && (
        <List.EmptyView
          title="Ask AI Hub"
          description={`Type a conversational query and hit Enter to source ${searchType}. The AI will parse your query.`}
          icon={Icon.Message}
        />
      )}

      {loading && searchType === "candidates" && (
        <List.Section title={`AI Phase: ${AI_LOADING_PHRASES[loadingPhase]}`}>
          <List.Item title="Processing Search Parameters..." icon={Icon.Stars} />
        </List.Section>
      )}

      {candidateResults && !loading && (
        <List.Section title={`AI Router found ${candidateResults.length} candidates`}>
          {candidateResults.map((candidate) => (
            <CandidateListItem key={candidate.id} candidate={candidate} />
          ))}
        </List.Section>
      )}

      {pastMatches && pastMatches.length > 0 && !candidateResults && searchType === "candidates" && (
        <List.Section title="Recent Searches">
          {pastMatches.map((matchItem: unknown) => {
            const match = matchItem as Record<string, unknown>;
            const criteria = (match.criteria || {}) as Record<string, unknown>;
            const talents = (match.talents || []) as unknown[];
            return (
              <List.Item
                key={(match.match_id as string) || Math.random().toString()}
                title={
                  (criteria.description as string) ||
                  (criteria.jobTitle as string) ||
                  (match.job_id as string) ||
                  "Candidate Search"
                }
                subtitle={`Status: ${(match.status as string) || "completed"}`}
                icon={Icon.MagnifyingGlass}
                accessories={[
                  { tooltip: "Candidates", text: `${talents.length} found` },
                  { date: match.created_at ? new Date(match.created_at as string) : new Date() },
                ]}
                actions={
                  <ActionPanel>
                    <Action
                      title="Load Results"
                      icon={Icon.Download}
                      onAction={() => {
                        if (match.match_id) {
                          setLoading(true);
                          setCurrentMatchId(match.match_id as string);
                          if (criteria.description) {
                            setQuery(criteria.description as string);
                          }
                        }
                      }}
                    />
                    <Action.CopyToClipboard title="Copy Match ID" content={(match.match_id as string) || ""} />
                  </ActionPanel>
                }
              />
            );
          })}
        </List.Section>
      )}

      {leadResults && (
        <List.Section title={`AI Router found ${leadResults.length} leads`}>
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

const AI_LOADING_PHRASES = [
  "Initializing vector database search...",
  "Running semantic analysis on 250,000 profiles...",
  "Computing cross-compatibility justifications...",
  "Re-ranking candidates based on culture fit...",
  "Applying LLM penalization constraints...",
  "Finalizing match scores...",
];
