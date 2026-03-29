import { List, Action, Icon, ActionPanel } from "@raycast/api";
import { format } from "date-fns";

import CandidateActions from "./CandidateActions";
import CandidateDetail from "./CandidateDetail";
import { getCandidateStatusIcon, getCandidateScoreIcon } from "./icons";
import { Candidate } from "./types";

export default function CandidateListItem({ candidate }: { candidate: Candidate }) {
  // Utilizing the `accessories` array to pack extreme data density without vertical bloat (Linear Way)
  const accessories: List.Item.Accessory[] = [
    {
      tag: {
        value: `${candidate.assessment.score}`,
        color:
          candidate.assessment.score >= 90
            ? "green"
            : candidate.assessment.score >= 80
              ? "yellow"
              : candidate.assessment.score >= 70
                ? "orange"
                : "red",
      },
      tooltip: `Match Score`,
    },
    {
      date: new Date(candidate.sourcedAt),
      tooltip: `Sourced: ${format(new Date(candidate.sourcedAt), "MMM d, yyyy")}`,
    },
    {
      icon: candidate.syncedToAts ? Icon.CheckCircle : undefined,
      tooltip: candidate.syncedToAts ? "Synced to ATS" : undefined,
    },
    {
      icon: Icon.Pin,
      text: candidate.location,
    },
    {
      icon: Icon.Building,
      text: candidate.currentCompany,
    },
    {
      icon: getCandidateStatusIcon(candidate.status),
      tooltip: `Status: ${candidate.status}`,
    },
  ];

  return (
    <List.Item
      key={candidate.id}
      title={`${candidate.firstName} ${candidate.lastName}`}
      subtitle={candidate.currentRole}
      icon={{
        value: getCandidateScoreIcon(candidate.assessment.score),
        tooltip: `Match Score: ${candidate.assessment.score}/100`,
      }}
      accessories={accessories}
      actions={
        <ActionPanel title={`${candidate.firstName} ${candidate.lastName}`}>
          <Action.Push title="Show Details" icon={Icon.Sidebar} target={<CandidateDetail candidate={candidate} />} />
          {/* Inherited actions overlay */}
          <CandidateActions candidate={candidate} />
        </ActionPanel>
      }
    />
  );
}
