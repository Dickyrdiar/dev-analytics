import type { TeamData } from "@/types/domain";

export const teamData: TeamData = {
  sprintData: [
    { label: "S37", Completed: 85, Planned: 100 },
    { label: "S38", Completed: 92, Planned: 95 },
    { label: "S39", Completed: 78, Planned: 90 },
    { label: "S40", Completed: 105, Planned: 100 },
    { label: "S41", Completed: 95, Planned: 110 },
    { label: "S42", Completed: 110, Planned: 105 },
  ],

  developers: [
    {
      avatar: "https://i.pravatar.cc/80?u=alice",
      name: "Alice Chen",
      role: "Senior Frontend Engineer",
      isOnline: true,
      metrics: [
        { label: "PRs Merged", value: "24", color: "positive" },
        { label: "Commits", value: "142", color: "positive" },
        { label: "Lines Added", value: "+4.2k", color: "positive" },
      ],
      tag: "High Velocity",
    },
    {
      avatar: "https://i.pravatar.cc/80?u=bob",
      name: "Bob Martinez",
      role: "Backend Engineer",
      isOnline: true,
      metrics: [
        { label: "PRs Merged", value: "18", color: "positive" },
        { label: "Commits", value: "98", color: "positive" },
        { label: "Lines Added", value: "-840", color: "negative" },
      ],
      tag: "Refactoring Phase",
    },
    {
      avatar: "https://i.pravatar.cc/80?u=carol",
      name: "Carol Nguyen",
      role: "Full Stack Engineer",
      isOnline: false,
      metrics: [
        { label: "PRs Merged", value: "12", color: "neutral" },
        { label: "Commits", value: "67", color: "neutral" },
        { label: "Lines Added", value: "+2.1k", color: "positive" },
      ],
    },
    {
      avatar: "https://i.pravatar.cc/80?u=dave",
      name: "Dave Kim",
      role: "DevOps Engineer",
      isOnline: true,
      metrics: [
        { label: "PRs Merged", value: "9", color: "neutral" },
        { label: "Commits", value: "45", color: "neutral" },
        { label: "Lines Added", value: "+1.3k", color: "positive" },
      ],
      tag: "High Velocity",
    },
    {
      avatar: "https://i.pravatar.cc/80?u=eve",
      name: "Eve Park",
      role: "ML Engineer",
      isOnline: false,
      metrics: [
        { label: "PRs Merged", value: "15", color: "positive" },
        { label: "Commits", value: "83", color: "positive" },
        { label: "Lines Added", value: "-320", color: "negative" },
      ],
    },
    {
      avatar: "https://i.pravatar.cc/80?u=frank",
      name: "Frank Liu",
      role: "Frontend Engineer",
      isOnline: true,
      metrics: [
        { label: "PRs Merged", value: "21", color: "positive" },
        { label: "Commits", value: "115", color: "positive" },
        { label: "Lines Added", value: "+3.8k", color: "positive" },
      ],
      tag: "Top Reviewer",
    },
  ],
};
