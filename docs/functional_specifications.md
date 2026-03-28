# Functional Specifications: "Zapier for Recruiters" (Integration Hub)

This document serves as the developer-ready blueprint for the AI-driven Candidate Sourcing and Integration Hub. It combines the strategic product vision from the SaaS Brainstormer session with the rigorous design vocabulary extracted from the Linear Raycast Extension (`linear_design_system.md`).

## 1. Product Objective
To build a blazing-fast, keyboard-first Raycast (or browser) extension that acts as a universal routing engine. It allows recruiters to source candidates from multiple providers, enrich their profiles via AI, and sync them flawlessly to legacy ATS platforms (like Flatchr) without storing heavy relational data locally.

## 2. Core Architecture & Infrastructure

### The "Bring Your Own Interface" App Layer (Frontend)
- **Framework**: Raycast Extension API (React-based) or a lightweight Next.js Chrome Extension floating overlay.
- **Design System**: Strict adherence to the `linear_design_system.md`.
  - Uses `LY_LIST_ITEM` for pipeline and candidate overviews.
  - Uses `LY_DETAIL_CARD` for candidate enrichment and notes.
  - Uses `LY_FORM_VIEW` for instantaneous job/sync creation.
  - All actions triggered via command palettes and hotkeys (e.g., `Cmd+Enter` to sync).

### The LLM Router Layer (Backend Middleware)
- **Compute**: A lightweight edge environment (e.g., Cloudflare Workers or Vercel Edge). It does not hold stateful data lakes; it acts as a high-speed router.
- **AI Schema Mapping Strategy**:
  Here is how the AI "organically maps schemas", answering the fundamental technical hurdle:
  1. **Provider Spec Repository**: Your backend stores the JSON schema skeletons of all Source Providers (LinkedIn, Sourcing APIs) and Destination ATS Providers (Flatchr).
  2. **The LLM Translation Function**: When a candidate is sourced from Provider A to be pushed to Flatchr, the candidate JSON and the Flatchr JSON schema are passed to an LLM via structured outputs (e.g., Gemini Structured Outputs or OpenAI function calling). The prompt: *"Map this candidate payload to strictly fit this destination schema."*
  3. **Caching / Pre-computing**: To ensure the UI remains instantly fast (under 100ms) and API costs remain negligible, the LLM isn't called for *every* candidate drag-and-drop. Instead, the AI generates mapping functions/templates *once* per provider connection. Your internal team can review these cached templates, and the extension just executes the fast JSON-to-JSON translation locally.

## 3. Core Workflows (MVP Scope)

### Workflow A: The Sourcing Sync (Multi-Diffusion)
1. **Trigger**: User opens the extension over a candidate profile or within the sourcing database view.
2. **Action**: User hits `Cmd+Enter` to "Sync to Flatchr".
3. **Execution**: 
   - The UI optimistically updates immediately (Linear style).
   - The backend runs the Cached Schema Map, translating the source payload to the Flatchr API payload.
   - The payload is dispatched to the Flatchr API in the background. If Flatchr is slow, a queue manages retries.

### Workflow B: The "Ask Linear" AI Command Palette
1. **Trigger**: User hits `Cmd+K`.
2. **Action**: A live chat / AI palette appears (the `LY_ACTION_MENU` equivalent).
3. **Execution**: User types *"Show me candidates from Provider X that match the Sr. Developer role in Flatchr."* The AI translates this to the appropriate API `GET` requests, merges the JSON locally, and displays the `LY_LIST_ITEM` results instantly.

## 4. Sub-Agent Development Instructions
When spawning developer sub-agents to build out this application, assign them these exact phases:
- **Agent A (The Designer)**: "Use `linear_design_system.md` to scaffold the React project. Create the base `LY_LIST_ITEM` and `LY_DETAIL_CARD` components. I want them identical to Linear's density."
- **Agent B (The Middleware)**: "Build the LLM Router Edge function. Take a mock Flatchr POST schema and a mock Sourcing Provider GET payload, and write the structured LLM prompt that writes the translation template."
- **Agent C (The Integrator)**: "Build the robust background queue. The Raycast UI must be optimistic. When a sync is submitted, the queue must handle Flatchr's 10-second API delay without blocking the user."
