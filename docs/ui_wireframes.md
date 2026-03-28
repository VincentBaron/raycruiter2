# Extension UI/UX Wireframes & Component Mapping

These wireframes illustrate exactly how the `linear_design_system.md` mapping will be applied to your Integration Extension. The UI assumes a Raycast/Command-Bar style interface: extreme density, keyboard accessibility, and a split-pane layout for detail views.

> [!CAUTION]
> **Strict Design Rule: NO EMOJIS (SVG Only)**
> The emojis shown in these text-based wireframes (like 📍, 🏢, ⭐) are purely ASCII placeholders. In the actual code implementation, the UI must be **100% emoji-free**. We will exclusively use the crisp, minimalistic Line Yard SVGs (`ly_status.svg`, `ly_priority.svg`) or the native monochromatic `@raycast/api` Icons to maintain the premium, professional feel of Linear.

---

## Screen 1: The Command Palette (Home)
**Goal:** The instant entry point. Search for candidates, view recent activity, or query the AI.
**Linear Component:** `Search.Bar` + `LY_LIST_ITEM`

```text
[ Search Candidates, Ask AI, or run commands...                    ] 

RECENT CANDIDATES
📄 John Doe         | 📍 Paris   | 🏢 OpenAI      | 🔄 Sourced | 🕒 2m ago  
📄 Sarah Connor     | 📍 Remote  | 🏢 Skynet Inc  | ✅ Synced  | 🕒 1h ago  

SAVED WORKFLOWS
⚡ Auto-Sync LinkedIn to Flatchr (Tech Roles)
⚡ Generate Outreach Emails for 'In Review' candidates

COMMANDS
💬 Ask AI Integration Hub (Cmd+K)
⚙️ Configure ATS Settings
```
**Component Mapping:**
- Each row uses `LY_LIST_ITEM`.
- Left-side includes the `icon` and `title` (Candidate Name).
- Right-side `accessories`: Location, Current Company, `LY_STATUS_ICON` (Sourced vs Synced), Date parsed.

---

## Screen 2: Candidate detail (The "Bring Your Own Interface" Overlay)
**Goal:** Deep dive into a sourced candidate. This screen is typically opened when executing "View Candidate" from Screen 1 or triggering the extension while browsing a LinkedIn profile.
**Linear Component:** `LY_DETAIL_CARD`

```text
[ Search...                                                      ] 

< LEFT PANE: DESCRIPTION (70%) > | < RIGHT PANE: METADATA (30%) >
                                 |
# John Doe                       | STATUS     [ 🔄 Sourced ] (LY_STATUS_ICON)
*Senior Frontend Engineer*       |
                                 | RATING     [ ⭐⭐ High  ] (LY_PRIORITY_ICON)
**Summary**                      |
10 years of experience in React  | SYNCED ATS [ ❌ None    ]
and building high-speed UI.      |
                                 | PROVIDER   [ 🔵 LinkedIn]
**Experience**                   |
- OpenAI (2020-Present)          | TAGS       [ React ] [ Agentic ]
- Google (2015-2020)             |
                                 | 
**Contact**                      | 
john.doe@email.com               |
------------------------------------------------------------------
[Press Cmd+K for Actions]
```
**Component Mapping:**
- **Left Pane**: Markdown rendered CV parsed dynamically by the AI/Extension.
- **Right Pane**: The strict `Accessories` stack. Uses the exact `LY_STATUS_ICON` and `LY_PRIORITY_ICON` mappings defined in the Design System.

---

## Screen 3: The Action Menu (Cmd+K)
**Goal:** The heart of the integration layer. When looking at a candidate (Screen 2), the recruiter hits `Cmd+K` to trigger workflows without clicking a single mouse button.
**Linear Component:** `LY_ACTION_MENU` (Nested Action Panel)

```text
[ Search actions...                                              ]

PRACTICAL COMMANDS
🔄 Sync to Flatchr (Cmd+Enter)
✉️ Draft Outreach Email
⭐ Rate Candidate (1-5)

CHANGE METADATA
🏷️ Add Tag...
📊 Change Status... -> (Opens StatusSubmenu: Sourced, Interview, Hired)
🏢 Assign Requisition... -> (Opens ProjectSubmenu: Fetches Flatchr Jobs)

DANGEROUS
🗑️ Delete from Local Cache
```
**Component Mapping:**
- Uses a highly organized `ActionPanel`. 
- **Submenus**: Changing status or assigning a requisition opens a sub-list (just like Linear's `StateSubmenu.tsx` and `ProjectSubmenu.tsx` we analyzed).
- **The Magic Sync (`Cmd+Enter`)**: This is where your LLM Router triggers. The UI optimisticly shows a green checkmark instantly, while the backend translates the CV to Flatchr.

---

## Screen 4: The AI Chat Interface ("Ask AI")
**Goal:** To manage the bulk workflows or ask complex queries spanning multiple sourcing providers.
**Linear Component:** Conversational List View

```text
[ Find me senior developers in Paris who match the Flatchr...    ]

💬 You
Find me senior developers in Paris who match the Flatchr "React Dev" Req.

🤖 AI Integration Hub
I found 12 candidates in your Sourcing Provider database that match the "React Dev" job description in Flatchr.

📄 Jane Smith       | 📍 Paris   | 🏢 Meta        | ⭐⭐⭐ | 🕒 1m ago  
📄 Marc Dupont      | 📍 Paris   | 🏢 StartupFlow | ⭐⭐   | 🕒 1m ago  

[Press Cmd+Enter on any row to instantly Sync to Flatchr]
```
**Component Mapping:**
- The AI essentially returns dynamic `LY_LIST_ITEM` rows inside the chat view, preventing the user from having to parse raw text. They can act on the AI results immediately using the same `LY_ACTION_MENU` shortcuts.
