import { Detail, ActionPanel, Icon } from "@raycast/api";
import { Candidate } from "./types";
import { getCandidateStatusIcon, getCandidateScoreIcon } from "./icons";
import CandidateActions from "./CandidateActions";

export default function CandidateDetail({ candidate }: { candidate: Candidate }) {
  // Using Raycast's markdown renderer for the left-pane resume
  const markdown = candidate.resumeText;

  return (
    <Detail
      markdown={markdown}
      metadata={
        <Detail.Metadata>
          <Detail.Metadata.Label 
            title="Status" 
            text={candidate.status} 
            // Ensures we strictly use the Linear SVGs without Emojis
            icon={getCandidateStatusIcon(candidate.status)} 
          />
          <Detail.Metadata.Label 
            title="Match Score" 
            text={`${candidate.assessment.score}/100`} 
            icon={getCandidateScoreIcon(candidate.assessment.score)} 
          />
          <Detail.Metadata.Label 
            title="Synced to ATS" 
            text={candidate.syncedToAts ? "Yes" : "No"} 
            icon={candidate.syncedToAts ? Icon.CheckCircle : Icon.XMarkCircle} 
          />
          <Detail.Metadata.Label 
            title="Provider" 
            text={candidate.provider} 
            icon={Icon.Globe} 
          />
          <Detail.Metadata.Separator />
          
          <Detail.Metadata.TagList title="Tags">
            {candidate.tags.map((tag) => (
              <Detail.Metadata.TagList.Item key={tag} text={tag} />
            ))}
          </Detail.Metadata.TagList>
          
          <Detail.Metadata.Separator />
          <Detail.Metadata.Label title="Pros" text="" />
          {candidate.assessment.pros.map((pro, index) => (
            <Detail.Metadata.Label key={index} title="" text={`• ${pro}`} icon={Icon.Check} />
          ))}
          
          <Detail.Metadata.Label title="Cons" text="" />
          {candidate.assessment.cons.map((con, index) => (
            <Detail.Metadata.Label key={index} title="" text={`• ${con}`} icon={Icon.Warning} />
          ))}
        </Detail.Metadata>
      }
      actions={
        <ActionPanel>
          <CandidateActions candidate={candidate} />
        </ActionPanel>
      }
    />
  );
}
