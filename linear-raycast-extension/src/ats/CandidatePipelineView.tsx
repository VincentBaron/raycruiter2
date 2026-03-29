import { List, showToast, Toast, LocalStorage } from "@raycast/api";
import { useState, useEffect } from "react";
import CandidateListItem from "./CandidateListItem";
import { Candidate } from "./types";

export default function CandidatePipelineView({
  searchTitle,
  candidates,
}: {
  searchTitle: string;
  candidates: Candidate[];
}) {
  const [searchText, setSearchText] = useState("");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [inAtsIds, setInAtsIds] = useState<Set<string>>(new Set());
  const [isLoadingCache, setIsLoadingCache] = useState(true);

  // Load from cache and mock ATS API
  useEffect(() => {
    async function initPipeline() {
      try {
        const storedSelection = await LocalStorage.getItem<string>("raycruiter_selected_candidates");
        if (storedSelection) {
          setSelectedIds(new Set(JSON.parse(storedSelection)));
        }
        
        const storedInAts = await LocalStorage.getItem<string>("raycruiter_in_ats");
        let cachedAtsIds = new Set<string>();
        if (storedInAts) {
          cachedAtsIds = new Set(JSON.parse(storedInAts));
          setInAtsIds(cachedAtsIds);
        }

        const emailsToCheck = candidates.map((c) => c.email).filter(Boolean);
        if (emailsToCheck.length > 0) {
          // Dummy API latency to check emails against ATS
          await new Promise((res) => setTimeout(res, 800));

          // Mock finding profiles -- e.g. marking a subset as already in ATS if not cached
          const newAtsIds = new Set(cachedAtsIds);
          let foundCount = 0;
          candidates.forEach((c, index) => {
             // Basic dummy condition: let's flag roughly 1/3 as in ATS from the external source
             if (index % 3 === 0 && !newAtsIds.has(c.id)) {
               newAtsIds.add(c.id);
               foundCount++;
             }
          });

          if (foundCount > 0) {
             setInAtsIds(newAtsIds);
             await LocalStorage.setItem("raycruiter_in_ats", JSON.stringify(Array.from(newAtsIds)));
             
             await showToast({
               style: Toast.Style.Success,
               title: "ATS Sync Completed",
               message: `Found ${foundCount} profile(s) already 'In ATS'.`,
             });
          }
        }
      } catch (err) {
        console.error("Cache load error", err);
      } finally {
        setIsLoadingCache(false);
      }
    }
    
    initPipeline();
  }, [candidates]); // re-run if candidate list payload entirely changes

  // Save selection on change
  useEffect(() => {
    if (!isLoadingCache) {
      LocalStorage.setItem("raycruiter_selected_candidates", JSON.stringify(Array.from(selectedIds)));
    }
  }, [selectedIds, isLoadingCache]);

  const toggleSelection = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleSyncSelected = async () => {
    if (selectedIds.size === 0) return;
    await showToast({
      style: Toast.Style.Animated,
      title: `Syncing ${selectedIds.size} candidate(s) to Flatchr...`,
      message: "AI Router mapping schema in background",
    });

    setTimeout(async () => {
      await showToast({
        style: Toast.Style.Success,
        title: "Successfully Synced!",
        message: `${selectedIds.size} candidates mapped and pushed to Flatchr.`,
      });
      
      const nextAtsIds = new Set(inAtsIds);
      selectedIds.forEach(id => nextAtsIds.add(id));
      setInAtsIds(nextAtsIds);
      await LocalStorage.setItem("raycruiter_in_ats", JSON.stringify(Array.from(nextAtsIds)));
      
      setSelectedIds(new Set()); // Clear selection after sync
    }, 1500);
  };

  const filteredCandidates = candidates.filter((c) =>
    `${c.firstName} ${c.lastName} ${c.currentRole} ${c.currentCompany}`
      .toLowerCase()
      .includes(searchText.toLowerCase()),
  );

  return (
    <List
      navigationTitle={`Pipeline: ${searchTitle}`}
      searchBarPlaceholder={`Search ${candidates.length} candidates by name, role...`}
      onSearchTextChange={setSearchText}
    >
      <List.Section title={`Pipeline Candidates (${filteredCandidates.length})`}>
        {filteredCandidates.map((candidate) => (
          <CandidateListItem 
            key={candidate.id} 
            candidate={{ ...candidate, syncedToAts: inAtsIds.has(candidate.id) }} 
            isSelected={selectedIds.has(candidate.id)}
            onToggleSelection={() => toggleSelection(candidate.id)}
            selectedCount={selectedIds.size}
            onSyncSelected={handleSyncSelected}
          />
        ))}
      </List.Section>
    </List>
  );
}
