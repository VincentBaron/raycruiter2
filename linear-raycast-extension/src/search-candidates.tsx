import { List } from "@raycast/api";
import { useState } from "react";

import CandidateListItem from "./ats/CandidateListItem";
import { mockCandidates } from "./ats/types";

export default function SearchCandidates() {
  const [searchText, setSearchText] = useState("");

  const filteredCandidates = mockCandidates.filter((c) =>
    `${c.firstName} ${c.lastName} ${c.currentRole} ${c.currentCompany}`
      .toLowerCase()
      .includes(searchText.toLowerCase()),
  );

  return (
    <List
      searchBarPlaceholder="Search sourced candidates by name, role, or company..."
      onSearchTextChange={setSearchText}
    >
      <List.Section title="Pipeline Candidates">
        {filteredCandidates.map((candidate) => (
          <CandidateListItem key={candidate.id} candidate={candidate} />
        ))}
      </List.Section>
    </List>
  );
}
