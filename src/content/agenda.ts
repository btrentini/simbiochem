import { z } from "zod";

import { site } from "@/content/site";
import { panel } from "@/content/speakers";

export const AGENDA_STATUS = ["confirmed", "tentative", "prospective"] as const;
export const AGENDA_KIND = [
  "ceremony",
  "keynote",
  "invited",
  "spotlight",
  "panel",
  "poster",
  "break",
  "social",
] as const;

export const agendaItemSchema = z.object({
  id: z.string().min(1).max(64),
  start: z.string().trim().max(12).default(""),
  end: z.string().trim().max(12).default(""),
  title: z.string().trim().min(1).max(160),
  detail: z.string().trim().max(400).default(""),
  status: z.enum(AGENDA_STATUS).default("confirmed"),
  kind: z.enum(AGENDA_KIND).default("invited"),
  /**
   * Who is on stage. Names must match the keys in content/media.ts so a
   * headshot resolves; unknown names fall back to initials. Separate multiple
   * people with "·" (the panel) and the row renders a stacked set of faces.
   */
  speaker: z.string().trim().max(200).default(""),
});

/** Split a `speaker` field into individual names. */
export function speakerNames(speaker: string): string[] {
  return speaker
    .split("·")
    .map((s) => s.trim())
    .filter(Boolean);
}

/**
 * The kind chip only earns its place when the title does not already say the
 * same thing — "Invited Talk" next to "Invited Talk — Yu-Shan Lin" was pure
 * duplication, and that repetition across every row is what made the schedule
 * feel busy.
 */
export function showsKindChip(item: { title: string; kind: AgendaItem["kind"] }): boolean {
  return !item.title.toLowerCase().includes(KIND_LABELS[item.kind].toLowerCase());
}

export const agendaSchema = z.object({
  title: z.string().trim().max(160).default("Workshop Schedule"),
  note: z.string().trim().max(400).default(""),
  updatedAt: z.string().optional(),
  items: z.array(agendaItemSchema).max(80),
});

export type AgendaItem = z.infer<typeof agendaItemSchema>;
export type Agenda = z.infer<typeof agendaSchema>;

export const KIND_LABELS: Record<(typeof AGENDA_KIND)[number], string> = {
  ceremony: "Ceremony",
  keynote: "Keynote",
  invited: "Invited Talk",
  spotlight: "Spotlight",
  panel: "Panel",
  poster: "Poster Session",
  break: "Break",
  social: "Social",
};

/** Default programme, updated from the organisers' confirmed agenda. */
export const defaultAgenda: Agenda = {
  title: "Workshop Schedule",
  note: `${site.dateDisplay} · ${site.roomDisplay}. Poster Session I setup begins at 08:30. The formal programme runs from 08:45 to 17:00, with keynotes, invited talks, community spotlights and two poster sessions. An optional social event follows in the evening.`,
  items: [
    { id: "poster-1-setup", start: "08:30", end: "08:45", title: "Poster Session I setup", detail: "", status: "confirmed", kind: "poster", speaker: "" },
    { id: "opening", start: "08:45", end: "09:00", title: "Opening remarks", detail: "", status: "confirmed", kind: "ceremony", speaker: "" },
    { id: "keynote-1", start: "09:00", end: "09:30", title: "Opening keynote · John Chodera", detail: "", status: "confirmed", kind: "keynote", speaker: "John Chodera" },
    {
      id: "spotlight-1",
      start: "09:30",
      end: "10:00",
      title: "Spotlights I",
      detail: [
        "Cross-taxon Coarse-Grained IDP Simulations Enable Architecture-Independent Generalization — Juan Velasquez",
        "Towards a General-Purpose Model for the Chemistry Discovery Workflow — Marvin Alberts",
        "High Accuracy Protein Structural Ensemble Prediction with Generative Flow Models — Yogesh Verma",
      ].join("\n"),
      status: "confirmed",
      kind: "spotlight",
      speaker: "",
    },
    { id: "invited-1", start: "10:00", end: "10:15", title: "Invited talk · Yu-Shan Lin", detail: "", status: "confirmed", kind: "invited", speaker: "Yu-Shan Lin" },
    { id: "invited-2", start: "10:15", end: "10:30", title: "Invited talk · Ai Niitsu", detail: "", status: "confirmed", kind: "invited", speaker: "Ai Niitsu" },
    { id: "break-1", start: "10:30", end: "10:45", title: "Morning coffee break", detail: "", status: "confirmed", kind: "break", speaker: "" },
    { id: "poster-1-open", start: "10:45", end: "10:50", title: "Poster Session I opens · Viva Biotech showcase", detail: "", status: "confirmed", kind: "poster", speaker: "" },
    { id: "poster-1", start: "10:50", end: "12:35", title: "Poster Session I · Viewing and lunch", detail: "", status: "confirmed", kind: "poster", speaker: "" },
    { id: "poster-1-close", start: "12:35", end: "12:40", title: "Poster Session I closes · NVIDIA showcase", detail: "", status: "confirmed", kind: "poster", speaker: "" },
    { id: "invited-3", start: "12:40", end: "12:55", title: "Invited talk · Yu Xie, Microsoft Research AI for Science", detail: "", status: "confirmed", kind: "invited", speaker: "Yu Xie" },
    {
      id: "spotlight-2",
      start: "12:55",
      end: "13:25",
      title: "Spotlights II",
      detail: [
        "PhysECD: A Physics-Constrained E(3)-Equivariant Framework for Electronic Circular Dichroism Spectrum Prediction — Yi Jiang",
        "Designing Ligated Nanoclusters with Flow Matching and Natural Language — Marvin Alberts",
        "All-Atom GPCR-Ligand Dynamics Simulation via a Residual Isometric Latent Flow Model — Jiying Zhang",
      ].join("\n"),
      status: "confirmed",
      kind: "spotlight",
      speaker: "",
    },
    { id: "poster-2-open", start: "13:25", end: "13:30", title: "Poster Session II opens · Novo Nordisk showcase", detail: "", status: "confirmed", kind: "poster", speaker: "" },
    { id: "break-2", start: "13:30", end: "13:50", title: "Afternoon coffee break and Poster Session II setup", detail: "", status: "confirmed", kind: "break", speaker: "" },
    { id: "poster-2", start: "13:50", end: "15:25", title: "Poster Session II · Viewing", detail: "", status: "confirmed", kind: "poster", speaker: "" },
    { id: "poster-2-close", start: "15:25", end: "15:30", title: "Poster Session II closes · Bioyond showcase", detail: "", status: "confirmed", kind: "poster", speaker: "" },
    {
      id: "panel",
      start: "15:30",
      end: "16:15",
      title: `Panel · ${panel.title}`,
      detail: [
        ...panel.panelists.map(({ name, affiliation }) => `${name} — ${affiliation}`),
        `Moderated by ${panel.moderator.name} — ${panel.moderator.affiliation}`,
      ].join("\n"),
      status: "confirmed",
      kind: "panel",
      speaker: panel.panelists.map(({ name }) => name).join(" · "),
    },
    { id: "keynote-2", start: "16:15", end: "16:45", title: "Closing keynote · Jack Yang", detail: "", status: "confirmed", kind: "keynote", speaker: "Jack Yang" },
    { id: "closing", start: "16:45", end: "17:00", title: "Best Paper Awards and final remarks", detail: "", status: "confirmed", kind: "ceremony", speaker: "" },
    { id: "social", start: "18:30", end: "21:00", title: "Optional evening social", detail: "", status: "tentative", kind: "social", speaker: "" },
  ],
};
