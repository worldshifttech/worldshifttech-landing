// The five example dashboards and everything they say. All of it is made up.
// Keep it that way: no client names, no client details, no real numbers, nothing a real client would recognise.
// Each decision takes 5 minutes, so the time back is the usual time minus 5.

export type Choice = { label: string; after: string };
export type Item = { title: string; found: string; unsure?: string; usual: number; choices: [Choice, Choice]; spot: [number, number] };
export type BoardId = "dock" | "week" | "drawing" | "site" | "offices";
export type Done = [boolean, boolean, boolean];

export type Board = {
  id: BoardId;
  work: string;
  name: string;
  forWhom: string;
  asked: string;
  picture: string;
  stats: { label: string; value: (done: Done) => string }[];
  items: [Item, Item, Item];
  clear: string;
};

export const TOOK = 5;
const count = (done: Done) => done.filter(Boolean).length;
const left = (done: Done, each: number[]) => each.reduce((sum, n, i) => sum + (done[i] ? 0 : n), 0);

// `spot` is where the marker sits on the picture, in percent from the left and the top.
export const BOARDS: Board[] = [
  {
    id: "dock",
    work: "Distribution",
    name: "Loading dock",
    forWhom: "A garden supply distributor, 45 people",
    asked: "Show me which trucks can leave, and what's missing from the ones that can't.",
    picture: "A loading dock with three trucks, drawn so you can see the boxes inside",
    stats: [
      { label: "Trucks ready", value: (d) => `${count(d)} of 3` },
      { label: "Still to load", value: (d) => `${left(d, [6, 12, 18])} cases` },
    ],
    items: [
      {
        title: "Truck 1 is six cases short",
        found: "The potting soil is in the building. It was put away in aisle 9 instead of aisle 4.",
        usual: 25,
        spot: [17, 30],
        choices: [
          { label: "Send someone to aisle 9", after: "Found it. All six cases are on, and the shelf label is fixed too." },
          { label: "Borrow from tomorrow's order", after: "Truck 1 is full. Tomorrow's order gets the cases from aisle 9." },
        ],
      },
      {
        title: "Truck 2's customer wants more",
        found: "They asked for 12 more planters at 7:40 this morning. You have 15, and the truck has room.",
        usual: 20,
        spot: [48, 30],
        choices: [
          { label: "Add them", after: "They're on. The customer was hoping it wasn't too late." },
          { label: "Check with the driver first", after: "Ten more minutes is fine with the driver. The planters are on." },
        ],
      },
      {
        title: "Two counts don't match",
        found: "Truck 3's order says 18 hoses. The shelf count says 11.",
        unsure: "I can't tell which one is wrong from here.",
        usual: 35,
        spot: [79, 30],
        choices: [
          { label: "Have someone count", after: "There are 18. Seven were behind the end shelf." },
          { label: "Call the customer", after: "They only need 11 today. The rest can go on Thursday." },
        ],
      },
    ],
    clear: "All three trucks can leave.",
  },
  {
    id: "week",
    work: "Marketing",
    name: "Launch week",
    forWhom: "A marketing team of six",
    asked: "Show me the week, and only stop me when something isn't ready.",
    picture: "A week of marketing pieces laid out from Monday to Friday, leading to a launch",
    stats: [
      { label: "Ready to go", value: (d) => `${7 + count(d)} of 10` },
      { label: "Needs you", value: (d) => `${3 - count(d)}` },
    ],
    items: [
      {
        title: "Tuesday's video has no captions",
        found: "I wrote them from the sound.",
        unsure: "One name could be Siobhan or Shevaun. I'm not sure, and names matter.",
        usual: 45,
        spot: [31, 31],
        choices: [
          { label: "It's Siobhan", after: "The captions are on. People can watch with the sound off." },
          { label: "Ask the person in the video", after: "It's Siobhan, who says thanks for asking." },
        ],
      },
      {
        title: "There are two Wednesday emails",
        found: "Two people each wrote one, and both are good. Your last three short ones got more replies.",
        usual: 30,
        spot: [50, 31],
        choices: [
          { label: "Use the short one", after: "It's set for Wednesday at 9. The long one is next month's article." },
          { label: "Use the long one", after: "It's set for Wednesday at 9, with the best line from the short one." },
        ],
      },
      {
        title: "Friday's photo needs a yes",
        found: "The photographer agreed to the website in August. Nobody has asked about ads.",
        usual: 25,
        spot: [88, 31],
        choices: [
          { label: "Ask the photographer", after: "It's a yes, with a credit. Their name is on it." },
          { label: "Use one of your own", after: "There was a good one from the workshop, with the whole team in it." },
        ],
      },
    ],
    clear: "The whole week is ready.",
  },
  {
    id: "drawing",
    work: "Engineering",
    name: "Drawing board",
    forWhom: "An engineering firm, 30 people",
    asked: "Show me the job on the drawing itself. I don't want another spreadsheet.",
    picture: "A drawing of a footbridge that fills in with color as each part is approved",
    stats: [
      { label: "Approved", value: (d) => `${9 + count(d)} of 12` },
      { label: "Open questions", value: (d) => `${3 - count(d)}` },
    ],
    items: [
      {
        title: "The soil report changed",
        found: "Page 14 has a new number for the east side. The footing drawing still uses the old one.",
        usual: 60,
        spot: [82, 74],
        choices: [
          { label: "Ask Dana to check it", after: "Dana ran it again. The footing gets wider, and the drawing shows it." },
          { label: "Check it yourself", after: "Both pages were already side by side. The new footing is on the drawing." },
        ],
      },
      {
        title: "The city has one question",
        found: "They want to know how water drains off the deck. You answered that for another job last year.",
        usual: 45,
        spot: [50, 60],
        choices: [
          { label: "Start from last year's answer", after: "You changed two lines and signed it. The deck is approved." },
          { label: "Write a new one", after: "Your sketch made it clear. The deck is approved." },
        ],
      },
      {
        title: "The railing has two heights",
        found: "One drawing says 42 inches and the other says 48.",
        unsure: "I don't know which one you meant, so I didn't change either.",
        usual: 30,
        spot: [27, 44],
        choices: [
          { label: "It's 48", after: "Both drawings say 48 now. Nothing has been cut yet." },
          { label: "Ask the client", after: "They want 48, because people will ride bikes across. Both drawings match." },
        ],
      },
    ],
    clear: "Every drawing is approved.",
  },
  {
    id: "site",
    work: "Web design",
    name: "Site in progress",
    forWhom: "A web design studio of nine",
    asked: "Show me the client's site, with their notes right where they mean them.",
    picture: "A pet groomer's website, half gray boxes and half finished",
    stats: [
      { label: "Pages done", value: (d) => `${5 + count(d)} of 8` },
      { label: "Client notes", value: (d) => `${3 - count(d)}` },
    ],
    items: [
      {
        title: "They don't love the big photo",
        found: "Their note says \"too serious\". They sent 40 photos in May, and six have someone smiling.",
        usual: 40,
        spot: [30, 43],
        choices: [
          { label: "Show them two of the six", after: "They picked the one with the dog." },
          { label: "Ask what serious means", after: "It was the gray background. They picked the one with the dog." },
        ],
      },
      {
        title: "Nobody can find the hours",
        found: "Four people emailed to ask last month. The hours are three taps away.",
        usual: 25,
        spot: [84, 19],
        choices: [
          { label: "Put them at the top", after: "They're the first thing you see now." },
          { label: "Put them on every page", after: "They're at the top of every page, and nobody has to ask." },
        ],
      },
      {
        title: "The booking form is long",
        found: "It asks 14 questions, and half the people stop at the sixth.",
        unsure: "Some might be there for a reason I can't see. Please check before you cut any.",
        usual: 35,
        spot: [76, 76],
        choices: [
          { label: "Ask the client", after: "Only three are needed. It fits on a phone now." },
          { label: "Split it into short steps", after: "The first step is just three questions. The rest can wait." },
        ],
      },
    ],
    clear: "The site is ready to show them.",
  },
  {
    id: "offices",
    work: "Managed services",
    name: "Every office at once",
    forWhom: "An IT support company, 20 people",
    asked: "Show me every office we look after, and who's been waiting longest.",
    picture: "A night map of eight offices, each joined by a line to the support desk in the middle",
    stats: [
      { label: "Offices OK", value: (d) => `${5 + count(d)} of 8` },
      { label: "Longest wait", value: (d) => (d.every(Boolean) ? "None" : `${Math.max(...[42, 25, 12].filter((_, i) => !d[i]))} min`) },
    ],
    items: [
      {
        title: "The dentist can't print",
        found: "It started after last night's update. Two other offices had this in the fall, and Ray fixed both.",
        usual: 50,
        spot: [23, 18],
        choices: [
          { label: "Ask Ray", after: "Ray had it working in one call, and wrote down how." },
          { label: "Undo last night's update", after: "They're printing. The update can go back on Sunday, when they're closed." },
        ],
      },
      {
        title: "A backup didn't finish",
        found: "The law office's backup stopped at 2 AM because the drive is full. Nothing is lost.",
        usual: 30,
        spot: [89, 18],
        choices: [
          { label: "Add more space", after: "It's running again. Next time you'll hear before it's full." },
          { label: "Call them first", after: "They were glad to hear it from you. It's running again." },
        ],
      },
      {
        title: "An odd sign-in at the school",
        found: "Someone signed in to a teacher's account from another state.",
        unsure: "It could be the teacher, traveling. I can't tell, so I haven't locked anything.",
        usual: 40,
        spot: [89, 71],
        choices: [
          { label: "Call the teacher", after: "It was the teacher, visiting family. Nobody got locked out." },
          { label: "Lock it, then call", after: "It was the teacher, visiting family, who says thanks for being careful." },
        ],
      },
    ],
    clear: "Every office is OK.",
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
