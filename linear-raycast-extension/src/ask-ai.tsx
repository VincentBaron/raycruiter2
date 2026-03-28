import { List, ActionPanel, Action, Icon } from "@raycast/api";
import { useState } from "react";
import CandidateListItem from "./ats/CandidateListItem";
import { mockCandidates } from "./ats/types";

export default function AskAi() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<typeof mockCandidates | null>(null);

  const handleSearch = () => {
    if (!query) return;
    setLoading(true);
    // Simulate LLM parsing/matching delay over the sourcing database
    setTimeout(() => {
      // Mocking the AI just returning all candidates for demo purposes
      setResults(mockCandidates); 
      setLoading(false);
    }, 1500);
  };

  return (
    <List
      isLoading={loading}
      searchBarPlaceholder="Find me senior developers in Paris who match the 'React Dev' job..."
      onSearchTextChange={setQuery}
      actions={
        <ActionPanel>
          <Action title="Analyze Query" icon={Icon.Stars} onAction={handleSearch} />
        </ActionPanel>
      }
    >
      {!results && (
        <List.EmptyView 
          title="Ask AI Hub"
          description="Type a conversational query and hit Enter. The AI will parse your sourcing providers."
          icon={Icon.Message} 
        />
      )}

      {results && (
        <List.Section title={`🤖 AI Router found ${results.length} candidates`}>
          {results.map(candidate => (
            <CandidateListItem key={candidate.id} candidate={candidate} />
          ))}
        </List.Section>
      )}
    </List>
  );
}
