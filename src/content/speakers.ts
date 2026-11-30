export type Speaker = {
  name: string;
  affiliation: string;
  role: "Keynote" | "Invited Speaker";
  status: "confirmed" | "tentative";
  /** Optional headshot in /public/people (e.g. "/people/frank-noe.jpg"). */
  image?: string;
  /** Optional one-line note shown in the floating profile. */
  blurb?: string;
  /** A slot that is announced but not yet filled — rendered as a placeholder,
   *  not as a clickable profile with nobody behind it. */
  placeholder?: boolean;
};

export const speakers: Speaker[] = [
  {
    name: "John Chodera",
    affiliation: "Sloan Kettering Institute · MSKCC",
    role: "Keynote",
    status: "confirmed",
    blurb:
      "John Chodera leads a lab at the Sloan Kettering Institute, part of Memorial Sloan Kettering Cancer Center in New York. His group builds physical models of how small molecules interact with proteins, pairing simulation with robot-driven laboratory experiments. He is a co-developer of the OpenMM simulation framework and a co-founder of the Open Force Field Initiative and the open-science COVID Moonshot. The lab's machine-learned force fields, such as espaloma, and its alchemical free energy methods map onto our themes of learned potentials and free energies.",
  },
  {
    name: "Jack Yang",
    affiliation: "UNSW Sydney",
    role: "Keynote",
    status: "confirmed",
    blurb:
      "Jack Yang is a Senior Lecturer in the UNSW School of Materials Science & Engineering. His research spans theory and design of materials and theoretical and computational chemistry.",
  },
  {
    name: "Yu-Shan Lin",
    affiliation: "Tufts University",
    role: "Invited Speaker",
    status: "confirmed",
    blurb:
      "Yu-Shan Lin is a computational chemist at Tufts University, where she is Professor of Chemistry and Dean of Academic Affairs for the School of Arts and Sciences. Her group combines molecular dynamics with machine learning to study cyclic peptides, and how modified amino acids shape protein folding. They developed StrEAMM, which predicts the structural ensembles of cyclic peptides from simulation data. That work fits our themes of conformational ensembles and enhanced molecular dynamics.",
  },
  {
    name: "Ai Niitsu",
    affiliation: "RIKEN IMS",
    role: "Invited Speaker",
    status: "confirmed",
    blurb:
      "Ai Niitsu leads the Laboratory for Dynamic Biomolecule Design at the RIKEN Center for Integrative Medical Sciences in Yokohama. The lab develops methods for designing peptides and membrane proteins with controllable conformational dynamics, pairing protein design with molecular simulation. That work spans de novo α-helical barrels acting as ion channels, and gREST enhanced-sampling simulations that tell ligand binders from non-binders. It connects to our themes of conformational ensembles and physical alignment.",
  },
  {
    name: "Yu Xie",
    affiliation: "Microsoft Research AI for Science",
    role: "Invited Speaker",
    status: "confirmed",
    blurb:
      "Yu Xie is a Senior Researcher at Microsoft Research AI for Science in Berlin, working on artificial intelligence for computational molecular and materials science.",
  },
];

export type Panelist = {
  name: string;
  affiliation: string;
  image?: string;
};

export const panel = {
  title: "Agents & Simulations",
  moderator: { name: "Pranam Chatterjee", affiliation: "University of Pennsylvania" },
  panelists: [
    { name: "John Chodera", affiliation: "Sloan Kettering Institute · MSKCC" },
    { name: "Anthony Costa", affiliation: "NVIDIA — Digital Biology" },
    { name: "Kristine Deibler", affiliation: "Novo Nordisk" },
    { name: "Konstantin Hemker", affiliation: "OpenAI" },
  ] as Panelist[],
};
