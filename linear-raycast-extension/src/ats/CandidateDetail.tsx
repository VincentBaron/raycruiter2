import { Detail, ActionPanel, Icon, Action, Color } from "@raycast/api";

import CandidateActions from "./CandidateActions";
import { getCandidateScoreIcon } from "./icons";
import { Candidate } from "./types";

export default function CandidateDetail({ 
  candidate,
  isSelected,
  onToggleSelection
}: { 
  candidate: Candidate;
  isSelected?: boolean;
  onToggleSelection?: () => void;
}) {
  const prosMarkdown = candidate.assessment.pros.map((pro) => `- ${pro}`).join("\n");
  const consMarkdown = candidate.assessment.cons.map((con) => `- ${con}`).join("\n");

  const markdown = `# ${candidate.firstName} ${candidate.lastName}

## Pros
${prosMarkdown || "- None"}

## Cons
${consMarkdown || "- None"}
`;

  return (
    <Detail
      markdown={markdown}
      metadata={
        <Detail.Metadata>
          <Detail.Metadata.Label
            title="Selected"
            text={isSelected ? "Yes" : "No"}
            icon={{
              source: isSelected ? Icon.CheckCircle : Icon.Circle,
              tintColor: isSelected ? Color.Green : Color.SecondaryText,
            }}
          />
          <Detail.Metadata.Label
            title="Match Score"
            text={`${candidate.assessment.score}/100`}
            icon={getCandidateScoreIcon(candidate.assessment.score)}
          />
          <Detail.Metadata.Label
            title="In ATS"
            text={candidate.syncedToAts ? "Yes" : "No"}
            icon={candidate.syncedToAts ? Icon.CheckCircle : Icon.XMarkCircle}
          />
          <Detail.Metadata.Label title="Provider" text={candidate.provider} icon={Icon.Globe} />
          <Detail.Metadata.Separator />

          <Detail.Metadata.TagList title="Tags">
            {candidate.tags.map((tag) => (
              <Detail.Metadata.TagList.Item key={tag} text={tag} />
            ))}
          </Detail.Metadata.TagList>
        </Detail.Metadata>
      }
      actions={
        <ActionPanel>
          {onToggleSelection && (
             <Action 
               title={isSelected ? "Deselect Candidate" : "Select Candidate"} 
               icon={isSelected ? Icon.Circle : Icon.Checkmark} 
               onAction={onToggleSelection}
               shortcut={{ modifiers: ["cmd"], key: "s" }}
             />
          )}
          <CandidateActions candidate={candidate} />
        </ActionPanel>
      }
    />
  );
}
