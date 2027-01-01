// The three made-up people on the example dashboard page, and everything their tools say.
// Nobody here is real. Keep it that way: no client names, no client details, no real numbers.
// Each decision takes 5 minutes, so the time back is the usual time minus 5.

export type Choice = { label: string; after: string };
export type Decision = { title: string; found: string; unsure?: string; usual: number; choices: [Choice, Choice] };
export type PersonId = "bakery" | "repair" | "events";

export type Person = {
  id: PersonId;
  name: string;
  job: string;
  said: string;
  tool: string;
  fit: string;
  start: string;
  clock: [string, string, string, string];
  counter: string;
  sceneLabel: string;
  decisions: [Decision, Decision, Decision];
  finish: string;
  spend: [Choice, Choice, Choice];
};

export const TOOK = 5;

export const PEOPLE: Person[] = [
  {
    id: "bakery",
    name: "Marisol",
    job: "runs deliveries for a bakery",
    said: "By the time I hear about a problem, the vans have already left.",
    tool: "Before the vans leave",
    fit: "So Marisol's tool shows one thing: what could stop a van this morning.",
    start: "Start the morning",
    clock: ["5:40 AM", "5:45 AM", "5:50 AM", "5:55 AM"],
    counter: "Vans ready",
    sceneLabel: "A bakery at dawn with three delivery vans and three shops waiting to open",
    decisions: [
      {
        title: "Van 1 has no driver",
        found: "Theo called in sick at 5:10. Two people could cover. Ana asked for more hours last week, and Ben knows the route.",
        usual: 40,
        choices: [
          { label: "Ask Ana", after: "Ana said yes. She'd been hoping for the hours." },
          { label: "Ask Ben", after: "Ben's in. He knows every stop, so nobody waits for bread." },
        ],
      },
      {
        title: "Van 2 is 12 loaves short",
        found: "There isn't enough rye this morning. I worked out two ways to handle it, and wrote the note to the shops for each.",
        usual: 30,
        choices: [
          { label: "Share it out evenly", after: "Every shop gets some rye, and they all know before they open." },
          { label: "Fill the school's order first", after: "The kids get their lunch bread. The other shops know theirs comes tomorrow." },
        ],
      },
      {
        title: "Van 3's first stop is upset",
        found: "The café says three of their orders came up short. I found two.",
        unsure: "I'm not sure about the third. The slip is smudged, so this one needs you.",
        usual: 35,
        choices: [
          { label: "I'll call them myself", after: "They were glad it was you. It was two, and the missing loaves are on the van." },
          { label: "Make up for all three", after: "They wrote back in a minute: \"Thanks for not making us argue.\"" },
        ],
      },
    ],
    finish: "All three vans are out.",
    spend: [
      { label: "Taste the new loaf", after: "The bakers have wanted your opinion on it since Monday." },
      { label: "Ride along on a route", after: "You finally meet the people who eat the bread." },
      { label: "Have breakfast at home", after: "Your kids can't believe you're still here." },
    ],
  },
  {
    id: "repair",
    name: "Joan",
    job: "sends out heating repair crews",
    said: "I spend all day on the phone finding out where everyone is.",
    tool: "Who's still cold?",
    fit: "So Joan's tool shows one thing: who is still waiting for heat.",
    start: "Start the shift",
    clock: ["4:15 PM", "4:20 PM", "4:25 PM", "4:30 PM"],
    counter: "Heat on the way",
    sceneLabel: "A snowy street at dusk with three cold, dark houses and a repair van",
    decisions: [
      {
        title: "A family with a baby has no heat",
        found: "Luis is 10 minutes away. Priya is 40 minutes away, and she has the right part on her truck.",
        usual: 35,
        choices: [
          { label: "Send Luis now", after: "Luis brings a space heater first, and Priya follows with the part. The baby's asleep." },
          { label: "Send Priya with the part", after: "Priya can fix it in one visit. Luis is dropping off a space heater until then." },
        ],
      },
      {
        title: "Mr. Hale has called three times",
        found: "His part came in this morning and nobody told him. His three calls are all in one place now, so he won't have to explain it again.",
        usual: 30,
        choices: [
          { label: "Call him myself", after: "He said you're the first person who called him back." },
          { label: "Text him a time and a name", after: "He knows it's 5:30, and that it's Luis. He's putting the coffee on." },
        ],
      },
      {
        title: "Two jobs might be the same house",
        found: "Both say 14 Birch. One says Birch Street and one says Birch Lane.",
        unsure: "I don't want to guess and send a crew to the wrong side of town.",
        usual: 50,
        choices: [
          { label: "Ask the customer", after: "It's Birch Lane. Nobody drives across town for nothing." },
          { label: "Ask who went last time", after: "Luis remembered the blue door. It's Birch Lane." },
        ],
      },
    ],
    finish: "Everyone's getting their heat back.",
    spend: [
      { label: "Ask the crew how it went", after: "Priya has an idea that would save everyone a trip." },
      { label: "Eat dinner sitting down", after: "It's still hot when you get to it." },
      { label: "Leave on time", after: "You're home before the snow gets heavy." },
    ],
  },
  {
    id: "events",
    name: "Amara",
    job: "plans weddings with a small crew",
    said: "Everything I need is in somebody's inbox.",
    tool: "Ready for Saturday?",
    fit: "So Amara's tool shows one thing: what Saturday still needs.",
    start: "Start the day",
    clock: ["9:00 AM", "9:05 AM", "9:10 AM", "9:15 AM"],
    counter: "Ready for Saturday",
    sceneLabel: "An empty field where a wedding tent, tables and lights will go",
    decisions: [
      {
        title: "Nobody has booked the tent crew",
        found: "I found their email from October. They can come Thursday or Friday, and rain is due on Friday.",
        usual: 30,
        choices: [
          { label: "Book Thursday", after: "The tent goes up dry, and the crew gets their Friday back." },
          { label: "Book Friday, early", after: "They start at 6, before the rain. Everyone knows the plan." },
        ],
      },
      {
        title: "The guest list changed again",
        found: "There are three versions. The newest one has 14 more people, and nobody has told the cook.",
        usual: 35,
        choices: [
          { label: "Tell the cook today", after: "The cook has three days to plan instead of three hours." },
          { label: "Check it with the couple", after: "Two of the 14 can't come. The cook gets the right number the first time." },
        ],
      },
      {
        title: "One guest can't have nuts",
        found: "It's in a reply from the bride's aunt, near the bottom.",
        unsure: "She doesn't say who it is. I don't want to guess about this one.",
        usual: 55,
        choices: [
          { label: "Call the aunt", after: "It's her grandson, Milo. The cook knows, and so does his table." },
          { label: "Make the whole menu nut free", after: "The cook says it's easy. Nobody has to worry, Milo included." },
        ],
      },
    ],
    finish: "Saturday's ready.",
    spend: [
      { label: "Walk the field with the couple", after: "They show you where they want to dance." },
      { label: "Write the crew a thank you", after: "One of them still has the last one you wrote." },
      { label: "Take a real lunch", after: "Outside, with your phone in your bag." },
    ],
  },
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
