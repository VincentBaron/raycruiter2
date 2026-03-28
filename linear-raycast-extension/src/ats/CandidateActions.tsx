import { Action, ActionPanel, Icon, showToast, Toast } from "@raycast/api";
import { Candidate } from "./types";

export default function CandidateActions({ candidate }: { candidate: Candidate }) {
  const handleSyncToAts = async () => {
    // This is where the LLM Router Magic from functional_specifications.md happens
    await showToast({
      style: Toast.Style.Animated,
      title: "Syncing to Flatchr...",
      message: "AI Router mapping schema in background",
    });

    // Simulate 1.5s delay to mock background sync queue
    setTimeout(() => {
      showToast({
        style: Toast.Style.Success,
        title: "Successfully Synced!",
        message: `${candidate.firstName} mapped and pushed to Flatchr.`,
      });
    }, 1500);
  };

  return (
    <>
      <ActionPanel.Section title="Practical Commands">
        <Action
          title="Sync to Flatchr"
          icon={Icon.Upload}
          shortcut={{ modifiers: ["cmd"], key: "enter" }}
          onAction={handleSyncToAts}
        />
        <Action.CopyToClipboard
          title="Draft Outreach Email"
          icon={Icon.Envelope}
          content={`Hi ${candidate.firstName},\n\nI noticed your impressive background at ${candidate.currentCompany} and wanted to reach out regarding a highly-relevant role...`}
        />
      </ActionPanel.Section>

      <ActionPanel.Section title="Change Metadata">
        <Action title="Add Tag..." icon={Icon.Tag} onAction={() => {}} />
        <Action title="Change Status..." icon={Icon.Pencil} onAction={() => {}} />
      </ActionPanel.Section>

      <ActionPanel.Section title="Dangerous">
        <Action
          title="Delete from Local Cache"
          icon={Icon.Trash}
          style={Action.Style.Destructive}
          onAction={() => {}}
        />
      </ActionPanel.Section>
    </>
  );
}
