export class JemmoClient {
  private baseUrl: string;
  private apiKey: string;
  private headers: Record<string, string>;

  constructor(baseUrl: string, apiKey: string) {
    this.baseUrl = baseUrl;
    this.apiKey = apiKey;
    this.headers = {
      Authorization: `Bearer ${this.apiKey}`,
      "x-api-key": this.apiKey,
      "Content-Type": "application/json",
    };
  }

  async createSearch(description: string): Promise<string> {
    const endpoint = `${this.baseUrl}/api/v1/matches`;

    if (description) {
      const bdtIntro =
        "🚀 Le Bureau des Talents est spécialisé dans la chasse, l’accompagnement et le coaching des talents pour les startups, les scale-ups et les entreprises à impact.";
      description = description.replace(bdtIntro, "").trim();
    }

    const payload: Record<string, any> = {
      query: description,
    };

    console.log(`[Jemmo] Creating search for job ${description}...`);
    // console.log(`[Jemmo] Original ATS Payload: ${JSON.stringify(atsPayload)}`);
    // console.log(`[Jemmo] Formatted Jemmo Request Payload: ${JSON.stringify(payload)}`);

    const response = await fetch(endpoint, {
      method: "POST",
      headers: this.headers,
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const text = await response.text();
      console.error(`[Jemmo] Search creation failed with status ${response.status} : ${text}`);
      throw new Error(`Search creation failed with status ${response.status}`);
    }

    const data = (await response.json()) as Record<string, any>;
    const matchId = data.match_id || "";
    console.log(`[Jemmo] Successfully created search for job ${description}. Match ID: ${matchId}`);
    return matchId;
  }

  async getMatchResults(matchId: string): Promise<Record<string, any>> {
    const endpoint = `${this.baseUrl}/api/v1/matches/${matchId}?include_details=true`;
    console.log(`[Jemmo] Fetching match results for matchId ${matchId}...`);

    const response = await fetch(endpoint, {
      method: "GET",
      headers: this.headers,
    });

    if (!response.ok) {
      const text = await response.text();
      console.error(`[Jemmo] Get match results failed with status ${response.status} : ${text}`);
      throw new Error(`Get match results failed with status ${response.status}`);
    }

    const data = (await response.json()) as Record<string, any>;
    console.log(`[Jemmo] Successfully fetched match ${matchId}.`);
    // console.log(`[Jemmo] Raw Match Results: ${JSON.stringify(data)}`);
    return data;
  }

  async getMatches(): Promise<Record<string, any>> {
    const endpoint = `${this.baseUrl}/api/v1/matches`;
    console.log(`[Jemmo] Fetching all past matches...`);

    const response = await fetch(endpoint, {
      method: "GET",
      headers: this.headers,
    });

    if (!response.ok) {
      const text = await response.text();
      console.error(`[Jemmo] Get all matches failed with status ${response.status} : ${text}`);
      throw new Error(`Get all matches failed with status ${response.status}`);
    }

    const data = (await response.json()) as Record<string, any>;
    console.log(`[Jemmo] Successfully fetched past matches.`);
    return data;
  }
}
