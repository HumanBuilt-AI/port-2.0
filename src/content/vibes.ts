/**
 * Vibes campaigns: seven short entries on one page (/work/vibes-campaigns).
 * Copy carried over from the old site's Vibes page, without years.
 * Screens are from Erika Geller's portfolio (erikageller.com), one page per campaign,
 * saved as public/work/vibes-campaigns/<id>-<n>.webp.
 */
export type VibesCampaign = {
  id: string;
  client: string;
  name: string;
  title: string;
  soft: string;
  body: string;
  /** Optional in-page link inside the body: the text to link and where it goes. */
  bodyLink?: { text: string; href: string };
  stats?: string[];
  cd: string;
  extra?: { label: string; href: string };
  /** Erika Geller's page for this campaign, where the screens come from. */
  source: string;
  screens: string[];
  /** Phone screens (portrait) or a landscape game. */
  shape: "phones" | "landscape";
};

export const vibesIntro = {
  title: "Seven campaigns,",
  soft: "one small screen.",
  lede: "Before every brand had an app, the text message did the heavy lifting. At Vibes I designed, and often built, the mobile pages behind a retailer’s texts: the swipe, the spin, the reveal. Here are seven, briefly.",
  meta: [
    ["Role", "Creative design, some front-end development"],
    ["Agency", "Vibes"],
    ["Copy", "Erika Geller"],
    ["Clients", "Chipotle, PetSmart, Lane Bryant, Redbox, Pep Boys"],
  ] as [string, string][],
};

export const vibesCampaigns: VibesCampaign[] = [
  {
    id: "chipotle-burrito-a-friend",
    client: "Chipotle",
    name: "Burrito-A-Friend",
    title: "Generosity,",
    soft: "with guac money on the line.",
    body: "Loyal fans got a text inviting them to send one friend a personalized card and a buy-one-get-one burrito. The sender got free chips and salsa, which is the correct reward for generosity.",
    stats: ["2.4× mobile subscriber growth year over year", "Bronze Smarties, MMA"],
    cd: "Bridget Ehmann",
    extra: { label: "Awards video", href: "https://vimeo.com/224655845" },
    source: "https://www.erikageller.com/chipotle-burritoafriend-1/",
    screens: ["Landing page: Send your BFF a free Chipotle", "Choose a message: You’re the chips to my guac", "Choose a message: Our friendship is guac solid", "Preview of the card before sending"],
    shape: "phones",
  },
  {
    id: "petsmart-black-friday",
    client: "PetSmart",
    name: "Black Friday",
    title: "Naughty or nice,",
    soft: "for pets.",
    body: "Enter your pet’s type and name, then scroll Santa’s lists to find out where they landed. The answers did quiet work afterward: PetSmart could text dog people about dogs and address messages to the pet by name.",
    cd: "Shane Dubay",
    source: "https://www.erikageller.com/petsmart-bf/",
    screens: ["Landing page: Has your pet been naughty or nice?", "Enter your pet’s name", "We made a list, checked it twice", "Santa’s lists, with the pet’s name circled and the offer"],
    shape: "phones",
  },
  {
    id: "petsmart-holiday",
    client: "PetSmart",
    name: "Holiday",
    title: "Clean up the toys",
    soft: "to find the deal.",
    body: "Members of the PetSmart Mobile list picked their pet, and the screen filled with that pet’s toys. A few swipes cleared them away to reveal a Black Friday offer. Like tidying up after your pet, with a better payoff.",
    cd: "Shane Dubay",
    source: "https://www.erikageller.com/petsmart-holiday/",
    screens: ["The texts that started it", "Pick your pet: woof or meow", "A screen full of cat toys", "A screen full of dog toys", "The reveal: $5 off $25"],
    shape: "phones",
  },
  {
    id: "lane-bryant-holiday",
    client: "Lane Bryant",
    name: "Holiday",
    title: "Ten days of doorbusters,",
    soft: "one swipe at a time.",
    body: "Shoppers joined the list for ten days of deals starting Black Friday week. Each morning’s text teased the offer and linked to a swipe reveal. Theme: treat yo self.",
    stats: ["Click-through 32 points above a regular broadcast", "98% retention", "Half of visitors entered the sweepstakes"],
    cd: "Shane Dubay",
    source: "https://www.erikageller.com/lane-bryant-holiday/",
    screens: ["The daily texts", "Day 1: swipe to reveal today’s doorbuster", "Today only: $20 ribbed lace-up tee", "Sweepstakes entry form", "The product page on lanebryant.com"],
    shape: "phones",
  },
  {
    id: "lane-bryant-welcome-center",
    client: "Lane Bryant",
    name: "Welcome Center",
    title: "A sign-up form",
    soft: "that talks back.",
    body: "Joining a retailer’s text list usually means a form. This one borrowed the rhythm of a chatbot, so new subscribers answered a few friendly questions instead of filling in fields. It’s an early cousin of the CreditNinja flow.",
    bodyLink: { text: "CreditNinja flow", href: "/work/creditninja" },
    cd: "Shane Dubay",
    source: "https://www.erikageller.com/lane-bryant-welcome-center/",
    screens: ["Hey, got a sec? First, what’s your first name?", "Last name and birthday", "ZIP code and email", "Look good? A summary to confirm", "Email sign-up and a thank-you"],
    shape: "phones",
  },
  {
    id: "redbox-days-of-deals",
    client: "Redbox",
    name: "Days of Deals",
    title: "Spin the popcorn,",
    soft: "get the deal.",
    body: "For POPtoberfest, movie fans texted in every day for a link to spin a Jolly Time popcorn box and reveal their deal. Extra actions earned bonus codes, and every offer came with its own popcorn pun.",
    cd: "Shane Dubay",
    source: "https://www.erikageller.com/rbxoctdeals/",
    screens: ["Let’s get popping: spin the popcorn box", "The reveal: 50¢ off any disc", "The daily deal texts", "More deal texts, one pun each", "Share for an extra deal"],
    shape: "phones",
  },
  {
    id: "pep-boys-holiday",
    client: "Pep Boys",
    name: "Holiday",
    title: "A gift for dad,",
    soft: "earned in three tries.",
    body: "Align Your Holiday: text for a link, then match the objects in three tries to win a Pep Boys offer. Three levels, each harder than the last. Win, then save the coupon to your phone or try the next level for another one.",
    cd: "Shane Dubay",
    source: "https://www.erikageller.com/pep-boys-holiday-1/",
    screens: ["Align Your Holiday: pick a skill level", "Tap anywhere to begin", "Almost got it: try again", "Congratulations: the offer"],
    shape: "landscape",
  },
];
