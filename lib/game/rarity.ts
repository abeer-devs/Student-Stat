export type Rarity =
  | "common"
  | "uncommon"
  | "rare"
  | "epic"
  | "legendary"
  | "mythic"
  | "omega";

export const rarityLabel: Record<Rarity, string> = {
  common: "COMMON",
  uncommon: "UNCOMMON",
  rare: "RARE",
  epic: "EPIC",
  legendary: "LEGENDARY",
  mythic: "MYTHIC",
  omega: "OMEGA",
};

/** Flat token classes — no outer glow. */
export function rarityTextClass(rarity: Rarity): string {
  switch (rarity) {
    case "common":
      return "text-muted";
    case "uncommon":
      return "text-phosphor-lit";
    case "rare":
      return "text-signal";
    case "epic":
      return "text-state";
    case "legendary":
      return "text-alert";
    case "mythic":
      return "text-alert";
    case "omega":
      return "text-synth-hi";
  }
}

export function rarityBorderClass(rarity: Rarity): string {
  switch (rarity) {
    case "common":
      return "border-line";
    case "uncommon":
      return "border-phosphor-lit/65";
    case "rare":
      return "border-signal/70";
    case "epic":
      return "border-state/65";
    case "legendary":
      return "border-alert/65";
    case "mythic":
      return "border-alert/75";
    case "omega":
      return "border-synth-hi/70";
  }
}
