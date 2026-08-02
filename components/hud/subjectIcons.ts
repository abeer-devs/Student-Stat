import type { ComponentType } from "react";
import {
  Atom,
  BookOpen,
  Buildings,
  ChartLineUp,
  Code,
  Flask,
  GlobeHemisphereWest,
  MathOperations,
  PaintBrush,
  Plant,
  TextAa,
} from "@phosphor-icons/react/dist/ssr";

export type SubjectIcon = ComponentType<{
  size?: number | string;
  weight?: "bold" | "regular" | "fill";
  className?: string;
}>;

export const subjectIcons: Record<string, SubjectIcon> = {
  math: MathOperations,
  physics: Atom,
  chem: Flask,
  bio: Plant,
  cs: Code,
  english: TextAa,
  history: BookOpen,
  geo: GlobeHemisphereWest,
  civics: Buildings,
  econ: ChartLineUp,
  arts: PaintBrush,
};

export function subjectIconFor(id: string): SubjectIcon {
  return subjectIcons[id] ?? MathOperations;
}
