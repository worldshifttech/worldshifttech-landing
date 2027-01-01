// What the menu shows, and the words for "Make your own". All of it is made up.
// Keep it that way: no client names, no client details, no real numbers, nothing a real client would recognise.

export type BoardId = "dock" | "week" | "drawing" | "site" | "offices";
export type Done = [boolean, boolean, boolean];
export type Board = { id: BoardId; work: string; forWhom: string; picture: string };

export const BOARDS: Board[] = [
  { id: "dock", work: "Distribution", forWhom: "A garden supply distributor, 45 people", picture: "A loading dock with three trucks, drawn so you can see the boxes inside" },
  { id: "week", work: "Marketing", forWhom: "A marketing team of six", picture: "A week of marketing pieces laid out from Monday to Friday" },
  { id: "drawing", work: "Engineering", forWhom: "An engineering firm, 30 people", picture: "A drawing of a footbridge that fills in with color" },
  { id: "site", work: "Web design", forWhom: "A web design studio of nine", picture: "A pet groomer's website, half gray boxes and half finished" },
  { id: "offices", work: "Managed services", forWhom: "An IT support company, 20 people", picture: "A night map of eight offices, each joined by a line to the support desk" },
];

// "Make one for you": three answers, and a sketch for every mix of the first two.
export const WATCH = [
  { id: "people", label: "People", said: "I look after people" },
  { id: "orders", label: "Orders", said: "I look after orders" },
  { id: "projects", label: "Projects", said: "I look after projects" },
  { id: "money", label: "Money", said: "I look after money" },
] as const;

export const PAIN = [
  { id: "waiting", label: "Waiting on answers", said: "waiting on answers gets in my way" },
  { id: "typing", label: "Typing things twice", said: "typing things twice gets in my way" },
  { id: "finding", label: "Finding things", said: "finding things gets in my way" },
  { id: "surprises", label: "Surprises", said: "surprises get in my way" },
] as const;

export const FEEL = [
  { id: "calm", label: "Calm" },
  { id: "bright", label: "Bright" },
  { id: "plain", label: "Plain" },
] as const;

export type WatchId = (typeof WATCH)[number]["id"];
export type PainId = (typeof PAIN)[number]["id"];
export type FeelId = (typeof FEEL)[number]["id"];
export type Sketch = { title: string; line: string; button: string; after: string };

export const SKETCHES: Record<WatchId, Record<PainId, Sketch>> = {
  people: {
    waiting: {
      title: "Who still owes me an answer",
      line: "Three people haven't answered yet. The oldest question is from Tuesday.",
      button: "Read the nudge",
      after: "\"Hi Sam, could you send me your hours by Thursday? Then everyone gets paid on time.\"",
    },
    typing: {
      title: "New people, typed once",
      line: "Jo starts on Monday. You typed the details once, and all four tools have them.",
      button: "See where they went",
      after: "Payroll, the schedule, email and the door list. They all match.",
    },
    finding: {
      title: "Who knows how?",
      line: "Someone asked how to close out the month. Renee wrote it down in May.",
      button: "Open Renee's steps",
      after: "Seven steps, and a note that step four changed in October.",
    },
    surprises: {
      title: "Days that look thin",
      line: "Next Friday two people are off, and nobody is on the front desk.",
      button: "See who could help",
      after: "Lee offered to swap a day last month. You could ask Lee first.",
    },
  },
  orders: {
    waiting: {
      title: "Orders waiting on someone",
      line: "Three orders only need a yes. The oldest has been waiting since Tuesday.",
      button: "Read the nudge",
      after: "\"Hi Ken, this order only needs your yes. Could you look at it today?\"",
    },
    typing: {
      title: "Every order, typed once",
      line: "Fourteen orders came in today. Nobody had to type them into a second tool.",
      button: "Show the one it asked about",
      after: "It has no delivery date. The tool asked you instead of guessing.",
    },
    finding: {
      title: "Where's that order?",
      line: "The blue chairs are on a truck. They should be here Thursday morning.",
      button: "See how it knows",
      after: "The driver's update from 9:15, and the order you sent on Monday.",
    },
    surprises: {
      title: "Orders that could be late",
      line: "Two orders might miss Friday. You still have three days to fix that.",
      button: "See the first one",
      after: "The lids are late. Another supplier has them for the same price.",
    },
  },
  projects: {
    waiting: {
      title: "What's stuck, and why",
      line: "Two projects are each waiting on one answer.",
      button: "See the first question",
      after: "\"Which of the two floor plans do we build?\" It's been with Ana since Monday.",
    },
    typing: {
      title: "Updates, written once",
      line: "You wrote one update this morning. Everyone who needed it has it.",
      button: "See who got it",
      after: "The crew, the client and your own list. You read it before it went out.",
    },
    finding: {
      title: "What did we decide?",
      line: "You picked the green tile, on a call in November.",
      button: "Show me the note",
      after: "\"Green, because it matches the door.\" Three of you were on the call.",
    },
    surprises: {
      title: "What could slip",
      line: "One project is two days behind, and nobody has said so yet.",
      button: "See why",
      after: "The permit is late. If the painters start first, you get a day back.",
    },
  },
  money: {
    waiting: {
      title: "Who hasn't paid yet",
      line: "Three invoices are late. One is from a customer you've had for years.",
      button: "Read the note to them",
      after: "\"Hi Dana, I think this one slipped by. Could you take a look this week?\"",
    },
    typing: {
      title: "Receipts, all filed",
      line: "Twenty-two receipts are where they belong. You didn't type any of them.",
      button: "Show the one it asked about",
      after: "A lunch for two. It wants to know who you were with.",
    },
    finding: {
      title: "Where did it go?",
      line: "That $480 was the oven repair in June.",
      button: "Show me the receipt",
      after: "Here it is, with the name of the person who fixed it.",
    },
    surprises: {
      title: "Bills on the way",
      line: "Two big bills land in the same week in March.",
      button: "See what could move",
      after: "One can be paid a week later, with no fee.",
    },
  },
};
