/**
 * Site-wide constants for SIMBIOCHEM II (NeurIPS 2026, Sydney).
 * Plain data — safe to import in both server and client components.
 */

export const site = {
  name: "SIMBIOCHEM",
  edition: "II",
  editionLong: "The 2nd SIMBIOCHEM Workshop",
  tagline: "Machine Learning for Simulations in Biology and Chemistry",
  venueShort: "NeurIPS 2026 · Sydney, Australia",
  host: "NeurIPS 2026 Workshop",
  city: "Sydney, Australia",
  dateDisplay: "Friday, 11 December 2026",
  dateNote: "NeurIPS 2026 workshop day",
  roomNames: "MR C4.6 and C4.7",
  roomDisplay: "Rooms MR C4.6 and C4.7",
  roomShort: "MR C4.6 & C4.7",
  expectedAttendance: "100–150 researchers",
  website: "https://simbiochem.com",
  socialEventUrl: "https://luma.com/lxx8jyzl",
  contactEmail: "workshop@simbiochem.com",
  guidingQuestion:
    "How can simulation, generative models, and agentic AI be fused into physics-aligned systems that learn from reality and accelerate biological and chemical discovery?",
  openReviewUrl:
    "https://openreview.net/group?id=NeurIPS.cc/2026/Workshop/Simbiochem&referrer=%5BHomepage%5D(%2F)",
  openReviewShort: "NeurIPS.cc/2026/Workshop/Simbiochem",
  neuripsCoiGuide: "https://neurips.cc/Conferences/2026/MainTrackHandbook#Conflicts-of-Interest",
  neuripsWorkshopGuide: "https://neurips.cc/Conferences/2026/WorkshopsGuidance",
} as const;

export type ImportantDate = {
  label: string;
  value: string;
  note?: string;
  tone?: "default" | "accent" | "emphasis";
};

export const deadlines = {
  submission: "04 September 2026",
  review: "21 September 2026",
  decisions: "28 September 2026",
} as const;

export const programmeCommitteeApplicationsOpen = false;

export const importantDates: ImportantDate[] = [
  {
    label: "Call for papers",
    value: "Closed",
    tone: "accent",
  },
  {
    label: "Submission deadline",
    value: deadlines.submission,
    note: "AoE",
    tone: "emphasis",
  },
  {
    label: "Acceptance decisions",
    value: deadlines.decisions,
    note: "AoE",
  },
  {
    label: "Workshop day",
    value: site.dateDisplay,
    note: site.roomDisplay,
  },
];

export const themes: string[] = [
  "Learned potentials & force fields",
  "Differentiable & enhanced molecular dynamics",
  "Conformational ensembles, kinetics & rare events",
  "Molecular foundation models & scientific post-training",
  "Physical alignment: calibrated uncertainty & free energies",
  "Agentic ML: tool-calling MD/QM, active learning, closed-loop discovery",
];

export const navLinks: { label: string; href: string }[] = [
  { label: "About", href: "/#about" },
  { label: "Speakers", href: "/#speakers" },
  { label: "Agenda", href: "/#agenda" },
  { label: "Call for Papers", href: "/call-for-papers" },
  { label: "Programme Committee", href: "/volunteer" },
  { label: "Organisers", href: "/#organisers" },
  { label: "Sponsors", href: "/#sponsors" },
  { label: "Venue", href: "/#venue" },
  { label: "Previous Editions", href: "/previous-editions/copenhagen" },
];

/**
 * What the workshop welcomes, and what reviews weigh. Shared verbatim by the
 * call for papers and the reviewer sign-up so the two cannot drift apart —
 * authors and reviewers should be reading the same standard.
 */
export const submissionEthos = {
  heading: "What we welcome",
  paragraphs: [
    "SIMBIOCHEM is a place for scientific discussion, not only for finished results. We actively welcome early-stage work: methods that look promising but are not yet validated in the lab, partial or negative results others can learn from, and early ideas that could steer where the community goes next.",
    "Experienced and early-career researchers are equally welcome, from academia and from industry. Work being early is not a mark against it here — we only ask that you are clear about what has been shown and what has not.",
  ],
  criteriaIntro:
    "Academic rigour still applies. Each paper receives three scores from 1 (poor) to 5 (excellent):",
  criteria: [
    { name: "Novelty", detail: "Does the paper present a genuinely new idea, direction or perspective?" },
    { name: "Clarity", detail: "Is the paper easy to understand and assess? Are its claims, limits and figures clear?" },
    { name: "Impact", detail: "Could the work meaningfully influence future research or practice?" },
  ],
} as const;
