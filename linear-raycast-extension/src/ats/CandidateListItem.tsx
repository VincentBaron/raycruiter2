import { List, Action, Icon, ActionPanel, Color } from "@raycast/api";
import { format } from "date-fns";

import CandidateActions from "./CandidateActions";
import CandidateDetail from "./CandidateDetail";
import { getCandidateStatusIcon, getCandidateScoreIcon } from "./icons";
import { Candidate } from "./types";

export default function CandidateListItem({ 
  candidate, 
  isSelected, 
  onToggleSelection,
  selectedCount,
  onSyncSelected
}: { 
  candidate: Candidate;
  isSelected?: boolean;
  onToggleSelection?: () => void;
  selectedCount?: number;
  onSyncSelected?: () => void;
}) {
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
      tooltip: candidate.syncedToAts ? "In ATS" : undefined,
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
      icon: {
        source: isSelected ? Icon.CheckCircle : Icon.Circle,
        tintColor: isSelected ? Color.Green : Color.SecondaryText,
      },
      tooltip: isSelected ? "Selected" : "Not Selected",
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
          <Action.Push 
            title="Show Details" 
            icon={Icon.Sidebar} 
            target={
              <CandidateDetail 
                candidate={candidate} 
                isSelected={isSelected} 
                onToggleSelection={onToggleSelection} 
              />
            } 
          />
          
          {onToggleSelection && (
             <Action 
               title={isSelected ? "Deselect Candidate" : "Select Candidate"} 
               icon={isSelected ? Icon.Circle : Icon.Checkmark} 
               onAction={onToggleSelection}
               shortcut={{ modifiers: ["cmd"], key: "s" }}
             />
          )}

          {selectedCount && selectedCount > 0 && onSyncSelected ? (
             <Action
               title={`Sync ${selectedCount} Selected to Flatchr`}
               icon={Icon.Upload}
               shortcut={{ modifiers: ["cmd"], key: "u" }}
               onAction={onSyncSelected}
             />
          ) : null}

          {/* Inherited actions overlay */}
          <CandidateActions candidate={candidate} />
        </ActionPanel>
      }
    />
  );
}
