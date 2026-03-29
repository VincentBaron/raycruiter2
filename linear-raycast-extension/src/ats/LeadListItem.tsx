import { List, Action, Icon, ActionPanel } from "@raycast/api";
import { format } from "date-fns";

import LeadDetail from "./LeadDetail";
import { getCandidateStatusIcon } from "./icons";
import { MantikLead } from "./types";

export default function LeadListItem({ lead }: { lead: MantikLead }) {
  const accessories: List.Item.Accessory[] = [
    {
      date: lead.job_creation_date ? new Date(lead.job_creation_date) : undefined,
      tooltip: lead.job_creation_date
        ? `Job Created: ${format(new Date(lead.job_creation_date), "MMM d, yyyy")}`
        : undefined,
    },
    {
      icon: lead.lead_email_status === "ok" ? Icon.CheckCircle : Icon.Warning,
      tooltip: lead.lead_email_status === "ok" ? "Valid Email" : "Risky Email",
    },
    {
      icon: Icon.Pin,
      text: lead.job_offer_location || lead.hq_location,
    },
    {
      icon: Icon.Person,
      text: lead.company_size,
      tooltip: "Company Size",
    },
    {
      icon: getCandidateStatusIcon("sourced"), // Re-using status icon as "Sourced" by default
      tooltip: "Sourced Lead",
    },
  ];

  return (
    <List.Item
      key={lead.company_id}
      title={`${lead.lead_first_name} ${lead.lead_last_name}`}
      subtitle={`${lead.lead_job_title} @ ${lead.company_name}`}
      icon={{
        value: Icon.Building,
        tooltip: lead.company_sectors || "Unknown Sector",
      }}
      accessories={accessories}
      actions={
        <ActionPanel title={`Lead: ${lead.lead_first_name} ${lead.lead_last_name}`}>
          <Action.Push title="Show Details" icon={Icon.Sidebar} target={<LeadDetail lead={lead} />} />
          {lead.lead_email && (
            <Action.CopyToClipboard
              title="Copy Email"
              content={lead.lead_email}
              shortcut={{ modifiers: ["cmd", "shift"], key: "c" }}
            />
          )}
          {lead.lead_linkedin && (
            <Action.OpenInBrowser
              title="Open LinkedIn"
              url={lead.lead_linkedin}
              shortcut={{ modifiers: ["cmd"], key: "l" }}
            />
          )}
        </ActionPanel>
      }
    />
  );
}
