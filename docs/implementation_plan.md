# ATS SaaS Project Setup & Brainstorming Let

This plan encapsulates the user's directive to deeply analyze the Linear Raycast extension, extract its UI/UX principles, and apply them as a foundational design system for a new Applicant Tracking System (ATS) SaaS. 

We have successfully digested the `linear-raycast-extension` and created a structured Knowledge Base to be used as a shared vocabulary (`LY_LIST_ITEM`, `LY_PRIORITY_ICON`, etc.) for all subsequent sub-agents. 

## Brainstorming Funnel Progress

### Step 1: The Spark (Completed)
**The Problem**: Incumbent ATS platforms (like Flatchr) are buggy, slow, and trap data. Managing candidate sourcing and job creation across multiple tools is fragmented and inefficient.
**The Audience**: Final clients (agencies and recruiters) who want a low-cost, flawless sourcing experience.
**The Solution**: An open-source, ultra-fast integration layer that lives entirely within a Raycast extension. It acts as a routing engine between automated sourcing providers and whatever CRM/ATS the client already uses. It handles high-value workflows (multi-diffusion, cross-checking candidates, emailing) without storing the data itself.

### Step 2: Market & Positioning (Completed)
**Competitors**: Currently, there are no direct competitors building a universal integration layer as a lightweight extension.
**USP (Unique Selling Proposition)**: 
1. **Cross-tool syncing**: A unified interface to talk with different tools simultaneously.
2. **Automated Interoperability**: Seamless workflows (e.g., closing a CRM deal directly transitions to opening an ATS Requisition).
3. **Limitless Enrichment Extraction**: The ability to enrich candidate profiles from *any* website.
**Market Trends**: Riding the wave of Agentic computing, MCP (Model Context Protocol), and composable HR tech systems rather than monolithic legacy software.

### Step 3: MVP Scope (The "Integration Hub" Pivot)
Given your existing service business and partnerships, the ATS tar-pit is completely avoided. You are building the **"Zapier for Recruiters" with a Linear UI**.
**Phase 1 (The AI Integration Extension)**:
1. **The LLM Router**: A backend utilizing your existing LLM-queryable integration API to map candidate fields organically between any Sourcing Provider and any target ATS.
2. **The Extension Interface**: A Raycast/browser extension UI natively built using the `LY_DESIGN_SYSTEM` mapped earlier. A single point of truth where clients can review sourced candidates, trigger the cross-sync, and interact with the AI.
3. **Pre-built Pipelines**: Out-of-the-box syncing for the two specific sourcing providers you mentioned, piping cleanly into legacy ATSs like Flatchr or CRMs.

### Key Differentiators (How to Stand Out)
To separate this from typical HR tech and standard Zapier workflows, your product needs an undeniable "wow" factor:
1. **Zero-Mapping Integrations (The LLM Magic)**: Traditional integration tools force users to manually map fields (`FirstName` -> `first_name`). Your tool uses the LLM to auto-map schemas on the fly. The user just clicks "Sync to Flatchr," and the AI formats the payload perfectly.
2. **Keyboard-First Extreme Speed**: Utilizing the `linear_design_system.md` mapping, workflows are executed via hotkeys (e.g., `Cmd+Enter` to sync candidate, `Cmd+K` to open the Ask AI command pallete) without waiting for sluggish web pages. 
3. **"Bring Your Own Interface"**: The extension acts as an overlay on top of existing platforms (LinkedIn/GitHub/Sourcing Tool). Recruiters never have to open the buggy ATS (like Flatchr) again; they pilot everything from your floating UI. 

### Step 4: Monetization & Growth (Completed)
**Business Model (B2B SaaS / Middleware)**: 
* **End-Client SaaS**: A monthly subscription for recruiters to use the extension, priced based on sync volume or AI actions.
* **Provider Partnerships**: The Tech Providers (who hate building integrations) become your channel partners. You could white-label the integration pipe or charge a revenue-share when they recommend your tool to their clients.
**Growth Channel**:
* You already have an incredible wedge: convert your existing service-business clients into SaaS subscribers.
* Partner-led growth: The two sourcing providers actively sell your extension for you so they don’t lose deals due to "integration issues."

## User Review Required

> [!IMPORTANT]
> **SaaS Brainstormer - Step 5: Functional Specifications**
> We have successfully navigated the funnel! We have pivoted from a bulky ATS to a sleek, high-margin, AI-driven integration product. 
> 
> My next step will be to generate the final **Functional Specifications** artifact. This document will map out the precise architecture, the Raycast-style UI components (using our `LY_*` keywords), and the AI flow required to build this.
> 
> *Are you ready to lock in this vision and have me generate the developer-ready Technical/Functional specs?*

## Proposed Changes

### Strategy Initialization
* Establish the base paradigm where the application looks and feels native, minimalistic, and dense.
* Set up sub-agent context: Ensure the `linear_design_system.md` file is actively referenced by AI agents when they begin generating React components or Raycast views.

### Future Architecture (Derived from Linear)
* **Candidate Objects** act exactly like Linear Issues (Title = Name, Description = Profile, Metadata = Status/Role/Rating).
* **Job Requisitions** act exactly like Linear Projects.
* **Recruiters/Hiring Managers** act exactly like Linear Assignees.
* Forms will use auto-focus, simple dropdowns, and optimistic UI updates for maximum speed and absolute minimum friction.

## Open Questions

> [!WARNING]
> * You mentioned wanting to create sub-agents immediately. Should we proceed fully through the 5-step Brainstormer funnel first to generate the `Functional Specifications`, or do you want to start scaffolding the codebase (Next.js/React or Raycast Extension?) in parallel while we brainstorm?
> * Do you want to physically copy the SVG icons from the linear repository into your ATS project assets folder, or just use the same conceptual mapping?

## Verification Plan

### Manual Verification
- Review the `linear_design_system.md` artifact to ensure the extracted keywords (`LY_LIST_ITEM`, `LY_DETAIL_CARD`) meet your expectations for a shared UI vocabulary.
- Confirm answers to the Brainstormer questions so we can proceed to Step 2 (Market & Positioning).
