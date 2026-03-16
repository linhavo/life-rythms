# Rhythms

A calm, low-pressure rhythm tracker. Not a to-do list, not a deadline manager — a way to keep the recurring things in your life from quietly slipping away.

---

## The Idea

Some things don't have deadlines, but they still matter. Calling grandma. Going on a trip. Watering the plants. These things have a natural _rhythm_ — you want to do them roughly every so often, not on a specific date.

**Rhythms** lets you track these as containers that slowly drain over time. When a container empties, it's simply ready to be refilled. No failure state. No overdue warnings. Just a gentle signal that something is due.

---

## How It Works

Each item has:

- A **name** (e.g. "Call grandma")
- A **rhythm** — how often it should happen (e.g. every 180 days)
- A **danger zone** — an optional threshold (e.g. last 14 days) where the bar shifts color to signal urgency
- An optional **section** for grouping (e.g. Family, Health, Home)

The bar fills the card and drains left to right over time. Items are sorted automatically — most urgent (most drained) at the top.

When you complete something, you **drag the card to the right** to refill it. An undo toast appears for 5 seconds in case of accidents.

---

## Core Features

- **Draining fill bars** — visual containers that empty over time based on your set rhythm
- **Auto-sorting** — most drained items always float to the top
- **Danger zone** — optional per-item threshold where the bar turns red
- **Drag to refill** — swipe a card right to mark it done; follows your finger in real time
- **Undo** — 5-second undo toast after every refill
- **Tap to open** — detail view with mark done, edit rhythm, and delete
- **Sections** — optional categories, accessible as filters via the hamburger menu
- **Notifications** _(planned)_ — nudge when an item enters its danger zone or empties

---

## Design Decisions

**Why drag instead of tap to refill?**
Accidental refills are worse than missed ones. A drag gesture is intentional, mirrors the visual direction of filling, and feels physically satisfying.

**Why no "overdue" state?**
The water/container metaphor reframes the app from a failure tracker to a rhythm tracker. An empty container is an invitation, not an accusation. Items sit calmly at empty until you're ready.

**Why sort globally, not per section?**
The most urgent thing always surfaces at the top regardless of category. Sections are just filters, not folders — the list is one unified, prioritized view.

**Why no fixed dates?**
The whole point is rhythm without rigidity. When you call grandma, the timer resets from that moment. No rescheduling, no missed deadlines, no calendar entries.

---

## Tech Stack (Recommended)

| Layer         | Choice                          | Reason                                         |
| ------------- | ------------------------------- | ---------------------------------------------- |
| Framework     | React Native + Expo             | Mobile-first, handles gestures & notifications |
| Gesture       | `react-native-gesture-handler`  | Smooth drag-to-refill interaction              |
| Animation     | `Animated` API                  | Fill bar width interpolation                   |
| Storage       | `AsyncStorage` or `expo-sqlite` | Persist items between sessions                 |
| Notifications | `expo-notifications`            | Danger zone & empty nudges                     |

---

## Project Structure (Proposed)

```
rhythms/
├── app/
│   ├── index.tsx          # Main list screen
│   ├── add.tsx            # Add new rhythm
│   └── [id].tsx           # Detail / edit screen
├── components/
│   ├── RhythmCard.tsx     # Fill bar card component
│   ├── DragRefill.tsx     # Gesture handler wrapper
│   └── FilterMenu.tsx     # Hamburger section filter
├── store/
│   └── items.ts           # State management + persistence
├── utils/
│   └── rhythm.ts          # getPct(), getTimeLeft(), isDanger()
└── notifications/
    └── schedule.ts        # Danger zone + empty triggers
```

---

## Item Data Model

```typescript
type RhythmItem = {
  id: string;
  name: string;
  rhythmDays: number; // How often, in days
  lastDone: number; // Unix timestamp of last completion
  dangerDays: number; // How many days before empty = danger zone (0 = disabled)
  color: string; // Accent color
  section?: string; // Optional category label
};
```

---

## Key Utility Functions

```typescript
// Percentage remaining (1 = full, 0 = empty)
function getPct(item: RhythmItem): number {
  const elapsed = (Date.now() - item.lastDone) / 86_400_000;
  return Math.max(0, Math.min(1, 1 - elapsed / item.rhythmDays));
}

// Human-readable time remaining
function getTimeLeft(item: RhythmItem): string {
  const daysLeft = item.rhythmDays - (Date.now() - item.lastDone) / 86_400_000;
  if (daysLeft <= 0) return "ready";
  if (daysLeft < 1) return "today";
  if (daysLeft < 14) return `${Math.round(daysLeft)} days left`;
  if (daysLeft < 60) return `${Math.round(daysLeft / 7)} weeks left`;
  return `${(daysLeft / 30).toFixed(1)} months left`;
}

// Whether item is in danger zone
function isDanger(item: RhythmItem): boolean {
  const daysLeft = item.rhythmDays - (Date.now() - item.lastDone) / 86_400_000;
  return item.dangerDays > 0 && daysLeft <= item.dangerDays;
}
```

---

## Build Priorities

1. **List screen** — cards, fill bars, sorting, time remaining label
2. **Add / edit screen** — name, rhythm, danger zone, section, color
3. **Drag to refill** — gesture + undo toast
4. **Section filters** — hamburger menu, filter pills
5. **Notifications** — danger zone trigger, empty trigger

---

## Conversation Summary

This app was designed through a conversation exploring the concept before writing a single line of code. Key decisions made along the way:

- **Started from the metaphor** — "a bottle of water dripping until empty" shaped the entire UX tone. No overdue, no failure, just a container waiting to be refilled.
- **Drag over tap** — accidental refills are worse than missed ones. Drag is intentional and satisfying. Undo covers the edge case.
- **Danger zone as opt-in** — like a fuel gauge red line. The user decides per item how much urgency they want. Keeps the default experience calm.
- **Sections as filters, not folders** — no nesting, no collapsing. One unified sorted list, with optional lenses.
- **Notifications are supporting, not core** — the list is the product. Notifications are just a tap on the shoulder to go look at it.
- **Prototype first** — a working HTML/React prototype was built in-conversation before moving to Claude Code, validating the visual concept against the sketches.
