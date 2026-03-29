import { List, ActionPanel, Action, Icon, LocalStorage, showToast, Toast } from "@raycast/api";
import { useState, useEffect } from "react";

import { Candidate } from "./ats/types";
import CandidatePipelineView from "./ats/CandidatePipelineView";
import { JemmoClient } from "./clients/jemmo_client";

const AI_LOADING_PHRASES = [
  "Initializing vector database search...",
  "Running semantic analysis on 250,000 profiles...",
  "Computing cross-compatibility justifications...",
  "Re-ranking candidates based on culture fit...",
  "Applying LLM penalization constraints...",
  "Finalizing match scores...",
];

export default function SearchCandidates() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);

  const [currentMatchId, setCurrentMatchId] = useState<string | null>(null);
  const [loadingPhase, setLoadingPhase] = useState(0);
  const [pastMatches, setPastMatches] = useState<Record<string, unknown>[] | null>(null);

  useEffect(() => {
    async function loadPastMatches() {
      try {
        const saved = await LocalStorage.getItem<string>("past_jemmo_searches");
        const matchesArray = saved ? JSON.parse(saved) : [];
        setPastMatches(matchesArray);
      } catch (err) {
        console.error("Failed to load past matches from local storage:", err);
      }
    }
    loadPastMatches();
  }, []); // Load once on mount

  const handleSearch = async () => {
    if (!query) return;
    setLoading(true);
    setCurrentMatchId(null);
    setLoadingPhase(0);

    try {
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
    } catch (err) {
      console.error(err);
      showToast(Toast.Style.Failure, "Search Failed", String(err));
      setLoading(false);
    }
  };

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (loading && currentMatchId) {
      interval = setInterval(async () => {
        try {
          const apiUrl = "https://api.jemmo.io";
          const apiKey = await LocalStorage.getItem<string>("jemmo_apiKey");

          if (!apiKey) return;

          const client = new JemmoClient(apiUrl, apiKey);
          const data = await client.getMatchResults(currentMatchId);
          console.log(`[Search] Jemmo poll response status: ${data.status}`);

          if (data.status === "completed") {
            const saved = await LocalStorage.getItem<string>("past_jemmo_searches");
            let past: Record<string, unknown>[] = [];
            if (saved) {
              past = JSON.parse(saved);
              const idx = past.findIndex((p: Record<string, unknown>) => p.match_id === currentMatchId);
              if (idx > -1) {
                past[idx].status = "completed";
                past[idx].talents = Array.isArray(data.talents) ? data.talents : [];
                await LocalStorage.setItem("past_jemmo_searches", JSON.stringify(past));
                setPastMatches(past);
              }
            }

            console.log(`[Search] Jemmo search completed!`);
            setLoading(false);
            setCurrentMatchId(null);
            showToast(Toast.Style.Success, "Search Completed", "Candidates are ready to view.");
          }
        } catch (err) {
          console.error(`[Search] Polling error:`, err);
        }
      }, 5000); // Polling every 5s
    }
    return () => clearInterval(interval);
  }, [loading, currentMatchId]);

  useEffect(() => {
    let animInterval: NodeJS.Timeout;
    if (loading) {
      setLoadingPhase(0);
      animInterval = setInterval(() => {
        setLoadingPhase((p) => (p + 1) % AI_LOADING_PHRASES.length);
      }, 3000); // Animation 3s per text
    }
    return () => clearInterval(animInterval);
  }, [loading]);

  return (
    <List
      isLoading={loading}
      searchBarPlaceholder="Find me senior developers in Paris who match the 'React Dev' job..."
      onSearchTextChange={setQuery}
      actions={
        <ActionPanel>
          <Action title="Analyze Query" icon={Icon.Stars} onAction={handleSearch} />
        </ActionPanel>
      }
    >
      {!loading && query.length > 0 && (
        <List.Item
          title={`Ask AI to source "${query}"`}
          icon={Icon.Stars}
          actions={
            <ActionPanel>
              <Action title="Analyze Query" icon={Icon.Stars} onAction={handleSearch} />
            </ActionPanel>
          }
        />
      )}

      {!loading && query.length === 0 && (!pastMatches || pastMatches.length === 0) && (
        <List.EmptyView
          title="Candidate Sourcing Hub"
          description={"Type a conversational query and hit Enter to source candidates. The AI will parse your query."}
          icon={Icon.Message}
        />
      )}

      {loading && (
        <List.Item title={AI_LOADING_PHRASES[loadingPhase]} icon={Icon.Stars} />
      )}

      {pastMatches && pastMatches.length > 0 && (
        <List.Section title="Recent Searches">
          {pastMatches.map((matchItem: unknown) => {
            const match = matchItem as Record<string, unknown>;
            const criteria = (match.criteria || {}) as Record<string, unknown>;
            const talents = (match.talents || []) as unknown[];
            
            const isCompleted = match.status === "completed";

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
                    <Action.Push
                      title="View Candidates pipeline"
                      icon={Icon.Eye}
                      target={
                        <CandidatePipelineView
                          searchTitle={(criteria.description as string) || "Candidates"}
                          candidates={mapJemmoToCandidates({ talents: match.talents, created_at: match.created_at })}
                        />
                      }
                    />
                    <Action.CopyToClipboard title="Copy Match ID" content={(match.match_id as string) || ""} />
                  </ActionPanel>
                }
              />
            );
          })}
        </List.Section>
      )}
    </List>
  );
}

function mapJemmoToCandidates(jemmoPayload: Record<string, unknown>): Candidate[] {
  try {
    if (!jemmoPayload || !Array.isArray(jemmoPayload.talents)) {
      console.log("[Search] No talents array found in jemmo payload", jemmoPayload);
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
    console.error("[Search] Failed to map candidates", err);
    return [];
  }
}
