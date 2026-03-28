# Linear Design System Analysis (LY_DS)

This document contains a deep architectural and visual analysis of the Linear Raycast Extension (`linear-raycast-extension`). It is meant to serve as a foundational knowledge base for our new ATS (Applicant Tracking System) SaaS, providing a strict semantic vocabulary and visual mapping.

## Core Design Principles (The "Linear Way")
1. **Information Density without Clutter:** Extreme use of right-hand "accessories" in list views to pack metadata (dates, tags, assignees, statuses) without expanding vertical height.
2. **Icon-Driven Wayfinding:** Almost every entity has an associated SVG or Emoji (priorities, states, projects, users). Colors are meaningful but used sparingly to adjust contrast.
3. **Keyboard-First Actions:** Operations are hidden in `ActionPanels`, grouped into standard submenus (e.g., Set Status, Assign To, Change Priority).
4. **Immediate Mutability:** Changes are reflected optimistically in the UI (`mutateList`) while background requests finish.

## Component & Keyword Taxonomy
We define the following strict keywords so sub-agents know *exactly* which design pattern to implement.

| Keyword | Description | Reference File in Linear |
| :--- | :--- | :--- |
| `LY_LIST_ITEM` | A dense row component mapping a main entity. Must include: `icon` (priority/state), `title`, `subtitle` (identifier), and `accessories` (right-aligned metadata array). | `IssueListItem.tsx` |
| `LY_DETAIL_CARD` | A master-detail split view. Left side: markdown describing the entity. Right side (Metadata): A vertical stack of key-value pairs (`Accessories`). | `IssueDetail.tsx` |
| `LY_FORM_VIEW` | A compact creation or edit form. Features auto-focus on the primary field, dropdowns for references (users, status), and clean submission actions. | `CreateIssueForm.tsx` |
| `LY_ACTION_MENU` | A deeply nested `<ActionPanel>` containing categorised sub-menus for modifying the entity (e.g., `<IssueActions>`). | `IssueActions.tsx` |

## Icon Systems & Mappings

The Linear extension relies on strict naming conventions in an `assets/` folder and dynamic tinting.

### 1. State / Status Icons (`LY_STATUS_ICON`)
*Location: `src/helpers/states.ts`*
States are grouped into 6 semantic types.
* `triage`: `triage.svg` (Unvetted / Inbox)
* `backlog`: `backlog.svg` (Pipeline)
* `unstarted`: `unstarted.svg` (To Do)
* `started`: `started.svg` (Active/In Progress)
* `completed`: `completed.svg` (Done/Hired)
* `canceled`: `canceled.svg` (Closed/Rejected)

### 2. Priority Icons (`LY_PRIORITY_ICON`)
*Location: `src/helpers/priorities.ts`*
Priority uses a visual signal-bar metaphor.
* `0`: `priority-no-priority.svg` (Dash)
* `1`: `priority-urgent.svg` (Warning/Exclamation)
* `2`: `priority-high.svg` (Three bars)
* `3`: `priority-medium.svg` (Two bars)
* `4`: `priority-low.svg` (One bar)

### 3. Entity Icons
*Location: `src/helpers/icons.ts` | `src/helpers/projects.ts`*
* **Projects:** `project.svg` (Folder/Target metaphor) with dynamic colors (`tintColor: { light: color, dark: color, adjustContrast: true }`).
* **Users:** Avatar images or fallback default user SVG.
* **Custom Emojis:** Falls back to `node-emoji` if an icon string matches the `/:.*:/` regex.

## Applying "LY_DS" to the ATS SaaS

To convert the Linear Project Management paradigm into the ATS Paradigm, we will substitute core data models while retaining the exact UI structures.

| Linear (Project Management) | ATS (Recruitment) | LY_DS Component to Use |
| :--- | :--- | :--- |
| **Issue** | **Candidate / Application** | `LY_LIST_ITEM` |
| **Issue Description** | **Resume parsing / Notes** | `LY_DETAIL_CARD` left-pane |
| **Workflow State** (e.g., In Progress) | **Hiring Stage** (e.g., Interviewing) | `LY_STATUS_ICON` |
| **Priority** (High, Low) | **Candidate Rating** / Fit (5-star, Top Tier) | `LY_PRIORITY_ICON` |
| **Assignee** | **Recruiter / Hiring Manager** | Avatar Accessory |
| **Project** | **Job Requisition / Role** | Project Icon Accessory |
| **Labels** | **Candidate Tags** (e.g., "React", "Senior") | Tag Accessories |

## Recommended Sub-Agent Directives
When delegating work to sub-agents to build the ATS, use these precise prompts:
* *"Create the Candidate Pipeline view using the **LY_LIST_ITEM** layout with **LY_STATUS_ICON** and **LY_PRIORITY_ICON** mapping to their recruiting stage and rating."*
* *"Build the specific candidate profile view. It must adhere to the **LY_DETAIL_CARD** structure with a solid metadata sidebar."*
* *"Implement the 'Move Stage' command using the **LY_ACTION_MENU** nested submenu pattern."*
