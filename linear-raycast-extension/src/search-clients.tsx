import { List } from "@raycast/api";
import { useState } from "react";

import LeadListItem from "./ats/LeadListItem";
import { mockLeads } from "./ats/types";

export default function SearchClients() {
  const [searchText, setSearchText] = useState("");

  const filteredLeads = mockLeads.filter((l) =>
    `${l.lead_first_name} ${l.lead_last_name} ${l.lead_job_title} ${l.company_name}`
      .toLowerCase()
      .includes(searchText.toLowerCase()),
  );

  return (
    <List searchBarPlaceholder="Search clients by lead name, role, or company..." onSearchTextChange={setSearchText}>
      <List.Section title="Sourced Leads (Clients)">
        {filteredLeads.map((lead) => (
          <LeadListItem key={lead.company_id} lead={lead} />
        ))}
      </List.Section>
    </List>
  );
}
