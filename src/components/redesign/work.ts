export type Discipline =
  "All" | "Digital" | "Commercial" | "Illustration" | "Brand" | "3D";
export type SelectedWork = {
  slug: string;
  title: string;
  discipline: Discipline;
  /** Other disciplines the project spans; it shows under these filters too. Keep in step with its CMS category. */
  alsoIn?: Discipline[];
  image: string;
  alt: string;
  description: string;
  credit: string;
  source?: string;
  result?: string;
  resultAlt?: string;
};
// Homepage curation only; never writes or replaces CMS records.
export const selectedWork: SelectedWork[] = [
  {
    slug: "transformers",
    title: "Transformers: Shattered Glass",
    discipline: "Commercial",
    alsoIn: ["Illustration"],
    image: "/redesign/shattered-glass-blaster.jpg",
    alt: "Blaster illustrated in electric pink, purple and blue",
    result: "/redesign/shattered-glass-packaging.jpg",
    resultAlt:
      "The same Blaster illustration on the finished Hasbro Pulse packaging",
    description:
      "From illustration to the shelf. Box art for the Shattered Glass series from Hasbro Pulse.",
    credit:
      "Illustration: Joey Dodd. Transformers / Hasbro. Packaging photo from Joey’s project; photographer not specified.",
    source: "https://joeydodd.artstation.com/projects/m8dLZv",
  },
  {
    slug: "zera-ledger",
    title: "Zera Ledger",
    discipline: "Digital",
    image: "/case-studies/zera-ledger/cover.jpg",
    alt: "Zera Ledger balance forecast and cover-the-gap mobile interfaces",
    description:
      "Making uneven income easier to understand, one practical decision at a time.",
    credit:
      "Product design & development: Joey Dodd. Existing repository project presentation.",
  },
  {
    slug: "the-last-readers",
    title: "The Last Readers",
    discipline: "Illustration",
    alsoIn: ["Digital"],
    image: "/case-studies/the-last-readers/cover.jpg",
    alt: "Illustrated pages from The Last Readers, in deep blue and vivid red",
    description:
      "An illustrated world that turns close reading into an adventure. An interactive graphic novel for Amplify Education.",
    credit:
      "Illustration: Joey Dodd. Art direction: Chris Kalb. Amplify Education.",
    source: "https://joeydodd.artstation.com/projects/Bm4Ao4",
  },
  {
    slug: "piko",
    title: "Piko",
    discipline: "Digital",
    image: "/case-studies/piko/cover.jpg",
    alt: "Piko’s student dashboard on desktop and mobile, showing its sample-data demo",
    description:
      "A clearer school day. A homework planner designed around students and their families.",
    credit:
      "Product design & development: Joey Dodd. Existing repository demo screenshots; sample data.",
  },
  {
    slug: "product-designs",
    title: "Marvel Mech Strike",
    discipline: "Commercial",
    image: "/redesign/mech-strike.jpg",
    alt: "Iron Man and Captain America Mech Strike toys with their design drawings behind them",
    description:
      "Character translated into physical form. Product design work shown alongside the finished Mech Strike figures.",
    credit:
      "Design work: Joey Dodd. Marvel characters. Product photo from Joey’s project; photographer not specified.",
    source: "https://joeydodd.artstation.com/projects/qA6D4z",
  },
  {
    slug: "kosaka-us",
    title: "Kosaka",
    discipline: "Brand",
    alsoIn: ["Digital"],
    image: "/case-studies/kosaka-us/cover.jpg",
    alt: "Kosaka’s visual identity and ecommerce website presentation",
    description:
      "A digital home for objects, identity and a considered shopping experience.",
    credit:
      "Design & development: Joey Dodd. Existing repository project presentation.",
  },
];
export const disciplines: Discipline[] = [
  "All",
  "Digital",
  "Commercial",
  "Illustration",
  "Brand",
  "3D",
];
export const disciplineLabels: Record<Discipline, string> = {
  All: "All work",
  Digital: "Digital products",
  Commercial: "Commercial design",
  Illustration: "Art & illustration",
  Brand: "Brand experiences",
  "3D": "3D & games",
};
