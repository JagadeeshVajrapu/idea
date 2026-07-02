/** Curated professional imagery — service providers & workforce (Snabbit/Pronto style) */

const q = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?w=${w}&q=80&auto=format&fit=crop`;

/** Hero gallery — professional women & teams in service roles */
export const heroGalleryImages = [
  {
    src: q("photo-1573496359142-b8d87734a5a2", 900),
    alt: "Professional lady security officer",
    label: "Security",
    featured: true,
  },
  {
    src: q("photo-1628177142898-93e36e4e3a50", 600),
    alt: "Professional housekeeping specialist",
    label: "Housekeeping",
  },
  {
    src: q("photo-1573497019940-1c28c88b4f3e", 600),
    alt: "Corporate reception and staffing professional",
    label: "Staffing",
  },
  {
    src: q("photo-1600880292203-757bb62b4baf", 600),
    alt: "Skilled workforce team briefing",
    label: "Manpower",
  },
  {
    src: q("photo-1611348586804-61bf6c080437", 600),
    alt: "Licensed security professional",
    label: "Protection",
  },
  {
    src: q("photo-1497366216548-37526070297c", 600),
    alt: "Modern corporate facility",
    label: "Facility",
  },
];

/** Primary hero portrait — warm, professional, service-focused */
export const heroMainPortrait = q("photo-1573496359142-b8d87734a5a2", 1000);

export const pageHeroImages = {
  home: q("photo-1573496359142-b8d87734a5a2", 1920),
  services: q("photo-1628177142898-93e36e4e3a50", 1920),
  about: q("photo-1521737711862-e3b97375f902", 1920),
  contact: q("photo-1423666639041-f56000c27a9a", 1920),
  industries: q("photo-1497366216548-37526070297c", 1920),
  book: q("photo-1556761175-5973dc0f32e7", 1920),
};

export const categoryHeroImages: Record<string, string> = {
  security: q("photo-1573496359142-b8d87734a5a2", 1920),
  housekeeping: q("photo-1628177142898-93e36e4e3a50", 1920),
  manpower: q("photo-1600880292203-757bb62b4baf", 1920),
  technical: q("photo-1473341304170-971dccb5ac1e", 1920),
  facility: q("photo-1497366216548-37526070297c", 1920),
  staffing: q("photo-1573497019940-1c28c88b4f3e", 1920),
};

export const categoryCardImages: Record<string, string> = {
  security: q("photo-1573496359142-b8d87734a5a2", 800),
  housekeeping: q("photo-1628177142898-93e36e4e3a50", 800),
  manpower: q("photo-1504307651254-35680f356dfd", 800),
  technical: q("photo-1473341304170-971dccb5ac1e", 800),
  facility: q("photo-1497366216548-37526070297c", 800),
  staffing: q("photo-1573497019940-1c28c88b4f3e", 800),
};

export const sectionImages = {
  platform: q("photo-1556761175-5973dc0f32e7", 900),
  team: q("photo-1522071820081-009f0129c71c", 900),
  operations: q("photo-1581092160562-40aa08e78837", 900),
  compliance: q("photo-1454165804606-c3d57bc86b40", 900),
};
