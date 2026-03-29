import { Detail, ActionPanel, Action, Icon } from "@raycast/api";
import { format } from "date-fns";

import { MantikLead } from "./types";

export default function LeadDetail({ lead }: { lead: MantikLead }) {
  const markdown = `
# ${lead.lead_first_name} ${lead.lead_last_name}
**${lead.lead_job_title || "Unknown Role"}** @ ${lead.company_name}

---

## 🧊 Icebreaker Generation
${lead.lead_icebreaker ? `> ${lead.lead_icebreaker}` : "> No automated icebreaker available."}

---

## 💼 Company Description
${lead.company_description ? lead.company_description : "No description provided."}

## 📝 Job Offer Context
**${lead.job_offer_title}**
_Posted on ${lead.job_offer_source} | ${lead.job_offer_location}_

${lead.job_offer_description}
    `;

  return (
    <Detail
      markdown={markdown}
      navigationTitle={`Lead: ${lead.lead_first_name} ${lead.lead_last_name}`}
      metadata={
        <Detail.Metadata>
          <Detail.Metadata.Label title="Lead Contact Info" />
          <Detail.Metadata.Label
            title="Email"
            text={lead.lead_email || "N/A"}
            icon={lead.lead_email_status === "ok" ? Icon.CheckCircle : Icon.Warning}
          />
          <Detail.Metadata.Link
            title="LinkedIn Profile"
            target={lead.lead_linkedin || ""}
            text={lead.lead_linkedin ? "View Profile" : "N/A"}
          />
          <Detail.Metadata.Label title="Location" text={lead.lead_location || lead.hq_location} icon={Icon.Pin} />

          <Detail.Metadata.Separator />
          <Detail.Metadata.Label title="Company Status" />
          <Detail.Metadata.Label title="Company Name" text={lead.company_name} icon={Icon.Building} />
          <Detail.Metadata.Label title="Size" text={lead.company_size || "Unknown"} />
          <Detail.Metadata.TagList title="Sectors">
            {lead.company_sectors
              ?.split(",")
              .map((sector) => (
                <Detail.Metadata.TagList.Item key={sector} text={sector.trim()} color={"#4d4f55"} />
              )) || <Detail.Metadata.TagList.Item text="N/A" />}
          </Detail.Metadata.TagList>

          <Detail.Metadata.Separator />
          <Detail.Metadata.Label title="Sourcing Metadata" />
          <Detail.Metadata.Label title="Source" text={lead.job_offer_source} icon={Icon.MagnifyingGlass} />
          {lead.job_creation_date && (
            <Detail.Metadata.Label
              title="Job Opened At"
              text={format(new Date(lead.job_creation_date), "MMM d, yyyy")}
              icon={Icon.Calendar}
            />
          )}
        </Detail.Metadata>
      }
      actions={
        <ActionPanel>
          <Action.OpenInBrowser title="Open LinkedIn" url={lead.lead_linkedin || lead.company_linkedin || ""} />
          {lead.lead_email && (
            <Action.CopyToClipboard
              title="Copy Email"
              content={lead.lead_email}
              shortcut={{ modifiers: ["cmd", "shift"], key: "c" }}
            />
          )}
          {lead.job_offer_url && (
            <Action.OpenInBrowser
              title="Open Job Source"
              url={lead.job_offer_url}
              shortcut={{ modifiers: ["cmd", "shift"], key: "j" }}
            />
          )}
        </ActionPanel>
      }
    />
  );
}
