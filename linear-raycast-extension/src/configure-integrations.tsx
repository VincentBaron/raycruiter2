import {
  List,
  ActionPanel,
  Action,
  Icon,
  Form,
  LocalStorage,
  useNavigation,
  showToast,
  Toast,
  Image,
} from "@raycast/api";
import { useState, useEffect } from "react";

interface IntegrationMock {
  id: string;
  name: string;
  category: "ATS" | "CRM" | "HRIS" | "Sourcing";
  description: string;
  status: "Connected" | "Not Connected";
  icon?: Image.ImageLike;
}

const defaultIntegrations: IntegrationMock[] = [
  {
    id: "jemmo",
    name: "Jemmo",
    category: "Sourcing",
    description: "Connect to push candidates via API.",
    status: "Not Connected",
    icon: { source: "jemmo.jpg", mask: Image.Mask.RoundedRectangle },
  },
  {
    id: "mantik",
    name: "Mantik",
    category: "Sourcing",
    description: "Connect to search for leads natively.",
    status: "Not Connected",
  },
  {
    id: "flatchr",
    name: "Flatchr",
    category: "ATS",
    description: "Connect to push candidates locally.",
    status: "Not Connected",
  },
  {
    id: "greenhouse",
    name: "Greenhouse",
    category: "ATS",
    description: "Sync your recruiting pipelines natively.",
    status: "Not Connected",
  },
  {
    id: "lever",
    name: "Lever",
    category: "ATS",
    description: "Export sourced candidates efficiently.",
    status: "Not Connected",
  },
  {
    id: "salesforce",
    name: "Salesforce",
    category: "CRM",
    description: "Map sourced clients and leads automatically.",
    status: "Not Connected",
  },
  {
    id: "hubspot",
    name: "HubSpot",
    category: "CRM",
    description: "Push lead data and track activity.",
    status: "Not Connected",
  },
  {
    id: "workday",
    name: "HRIS",
    category: "HRIS",
    description: "Enterprise human resources platform.",
    status: "Not Connected",
  },
];

export default function ConfigureIntegrations() {
  const [integrations, setIntegrations] = useState<IntegrationMock[]>(defaultIntegrations);

  useEffect(() => {
    (async () => {
      const stored = await LocalStorage.allItems();
      setIntegrations((prev) =>
        prev.map((i) => {
          let connected = false;
          if (i.id === "jemmo") {
            connected = !!stored[`${i.id}_apiKey`];
          } else {
            connected = !!(stored[`${i.id}_apiUrl`] && stored[`${i.id}_apiKey`]);
          }
          return { ...i, status: connected ? "Connected" : "Not Connected" };
        }),
      );
    })();
  }, []);

  return (
    <List searchBarPlaceholder="Search integrations...">
      {integrations.map((integration) => (
        <List.Item
          key={integration.id}
          icon={integration.icon || Icon.Link}
          title={integration.name}
          subtitle={integration.description}
          accessories={[
            { tag: integration.category },
            {
              tag:
                integration.status === "Connected"
                  ? { color: "green", value: "Connected" }
                  : { color: "gray", value: "Not Connected" },
            },
          ]}
          actions={
            <ActionPanel>
              <Action.Push
                title="Configure Integration"
                icon={Icon.Gear}
                target={<IntegrationSetupForm integration={integration} setIntegrations={setIntegrations} />}
              />
            </ActionPanel>
          }
        />
      ))}
    </List>
  );
}

function IntegrationSetupForm({
  integration,
  setIntegrations,
}: {
  integration: IntegrationMock;
  setIntegrations: React.Dispatch<React.SetStateAction<IntegrationMock[]>>;
}) {
  const { pop } = useNavigation();
  const [apiUrl, setApiUrl] = useState("");
  const [apiKey, setApiKey] = useState("");
  const [loading, setLoading] = useState(true);

  // Jemmo uses hardcoded URL
  const showUrl = integration.id !== "jemmo";

  useEffect(() => {
    (async () => {
      if (showUrl) {
        const url = await LocalStorage.getItem<string>(`${integration.id}_apiUrl`);
        if (url) setApiUrl(url);
      }
      const key = await LocalStorage.getItem<string>(`${integration.id}_apiKey`);
      if (key) setApiKey(key);
      setLoading(false);
    })();
  }, [integration.id, showUrl]);

  const handleSubmit = async () => {
    if (showUrl) {
      await LocalStorage.setItem(`${integration.id}_apiUrl`, apiUrl);
    }
    await LocalStorage.setItem(`${integration.id}_apiKey`, apiKey);

    setIntegrations((prev: IntegrationMock[]) =>
      prev.map((i) => {
        if (i.id !== integration.id) return i;
        let connected = false;
        if (i.id === "jemmo") connected = !!apiKey;
        else connected = !!(apiUrl && apiKey);
        return { ...i, status: connected ? "Connected" : "Not Connected" };
      }),
    );

    showToast({
      style: Toast.Style.Success,
      title: "Settings Saved",
      message: `${integration.name} configuration updated.`,
    });
    pop();
  };

  return (
    <Form
      isLoading={loading}
      actions={
        <ActionPanel>
          <Action.SubmitForm title="Save Configuration" onSubmit={handleSubmit} />
        </ActionPanel>
      }
    >
      <Form.Description
        title={`Setup ${integration.name}`}
        text="Enter the required credentials below to sync data locally."
      />
      {showUrl && (
        <Form.TextField
          id="apiUrl"
          title="API URL"
          placeholder="https://api.provider.com/v1"
          value={apiUrl}
          onChange={setApiUrl}
        />
      )}
      <Form.PasswordField
        id="apiKey"
        title="API Key"
        placeholder="Bearer Token or Key"
        value={apiKey}
        onChange={setApiKey}
      />
    </Form>
  );
}
