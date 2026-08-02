export type CosmeticSlotId =
  | "title"
  | "badge"
  | "banner"
  | "theme"
  | "frame";

export type CosmeticSlot = {
  id: CosmeticSlotId;
  label: string;
  equipped: string;
  note: string;
};

export const cosmeticSlots: CosmeticSlot[] = [
  {
    id: "title",
    label: "Main Title",
    equipped: "Trailblazer",
    note: "Unlock through learning only.",
  },
  {
    id: "badge",
    label: "Badge",
    equipped: "Streak hold",
    note: "Never pay-to-win.",
  },
  {
    id: "banner",
    label: "Banner",
    equipped: "Genesis matte",
    note: "Season rewards only.",
  },
  {
    id: "theme",
    label: "Background Theme",
    equipped: "CRT charcoal",
    note: "Earned themes only.",
  },
  {
    id: "frame",
    label: "Avatar Frame",
    equipped: "Phoenix rim",
    note: "Guild climb unlocks frames.",
  },
];
