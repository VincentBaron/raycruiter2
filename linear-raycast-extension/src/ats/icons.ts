import { Image } from "@raycast/api";

import { CandidateStatus } from "./types";

type IconAsset = {
  light: Image.Asset;
  dark: Image.Asset;
};

// We reuse the Linear enum for conceptual mapping to the SVGs
export enum LinearStateType {
  triage = "triage",
  backlog = "backlog",
  unstarted = "unstarted",
  started = "started",
  completed = "completed",
  canceled = "canceled",
}

const statusIcons: Record<LinearStateType, IconAsset> = {
  [LinearStateType.triage]: { light: "light/triage.svg", dark: "dark/triage.svg" },
  [LinearStateType.backlog]: { light: "light/backlog.svg", dark: "dark/backlog.svg" },
  [LinearStateType.unstarted]: { light: "light/unstarted.svg", dark: "dark/unstarted.svg" },
  [LinearStateType.started]: { light: "light/started.svg", dark: "dark/started.svg" },
  [LinearStateType.completed]: { light: "light/completed.svg", dark: "dark/completed.svg" },
  [LinearStateType.canceled]: { light: "light/canceled.svg", dark: "dark/canceled.svg" },
};

// Colors extracted from Linear's default theme
const StateColors: Record<LinearStateType, string> = {
  [LinearStateType.triage]: "#E2E2E2",
  [LinearStateType.backlog]: "#BEC2C8",
  [LinearStateType.unstarted]: "#E2E2E2",
  [LinearStateType.started]: "#F2C94C",
  [LinearStateType.completed]: "#5E6AD2",
  [LinearStateType.canceled]: "#9CA6AF",
};

// Mappings from our ATS Candidate status to the Linear icons
export function getCandidateStatusIcon(status: CandidateStatus) {
  let type: LinearStateType;
  switch (status) {
    case "sourced":
      type = LinearStateType.backlog; // Mapped to Backlog (Pipeline)
      break;
    case "screening":
      type = LinearStateType.unstarted; // Mapped to To Do
      break;
    case "interview":
    case "offer":
      type = LinearStateType.started; // Mapped to In Progress
      break;
    case "hired":
      type = LinearStateType.completed; // Mapped to Done
      break;
    case "rejected":
      type = LinearStateType.canceled; // Mapped to Canceled
      break;
  }

  const color = StateColors[type];

  return {
    source: statusIcons[type],
    tintColor: { light: color, dark: color, adjustContrast: true },
  };
}

const priorityIcons: Record<number, IconAsset> = {
  0: { light: "light/priority-no-priority.svg", dark: "dark/priority-no-priority.svg" },
  1: { light: "light/priority-urgent.svg", dark: "dark/priority-urgent.svg" },
  2: { light: "light/priority-high.svg", dark: "dark/priority-high.svg" },
  3: { light: "light/priority-medium.svg", dark: "dark/priority-medium.svg" },
  4: { light: "light/priority-low.svg", dark: "dark/priority-low.svg" },
};

// Maps a raw score to the Linear priority icons
export function getCandidateScoreIcon(score: number) {
  let priorityLevel = 0; // No priority

  if (score >= 90)
    priorityLevel = 1; // Urgent
  else if (score >= 75)
    priorityLevel = 2; // High
  else if (score >= 55)
    priorityLevel = 3; // Medium
  else priorityLevel = 4; // Low (or <55)

  return {
    source: priorityIcons[priorityLevel],
    // Priorities use standard text color tinting, we'll let Raycast handle it automatically
  };
}
