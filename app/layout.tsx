import type { Metadata } from "next";
import { Geist, IBM_Plex_Mono, Space_Grotesk } from "next/font/google";
import { AppShell } from "@/components/layout/AppShell";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import "./globals.css";

const themeBootScript = `(() => {
  try {
    const stored = localStorage.getItem("student-stat-theme");
    const theme =
      stored === "light" || stored === "dark"
        ? stored
        : window.matchMedia("(prefers-color-scheme: light)").matches
          ? "light"
          : "dark";
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  } catch (_) {
    document.documentElement.dataset.theme = "dark";
  }
})();`;

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Student Stat | Progress you can feel",
    template: "%s | Student Stat",
  },
  description:
    "Student Stat connects Socratic tutoring, adaptive practice, and earned progression for students, teachers, and parents.",
  icons: {
    icon: "/brand/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${geist.variable} ${spaceGrotesk.variable} ${ibmPlexMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
      </head>
      <body
          className="min-h-dvh bg-void font-sans text-ink antialiased"
          data-chrome="soft"
        >
        <template
          dangerouslySetInnerHTML={{
            __html: `<!--
THESIS: Student Stat makes learning state playable and refuses stacked dashboard marketing.
OWN-WORLD: Dual-audience violet CRT instrument — soft operate chrome for teachers/parents, play amp for students; purple primary, periwinkle XP, cyan/magenta accents, lime mastery. No amber. Radius 4px.
STORY: Play a tutor encounter, scroll a linked quest campaign, see role outcomes, then start free.
FIRST VIEWPORT: Asymmetric offer left and a playable tutor instrument right that earns XP and unlocks a node.
FORM: Playable quest landing, approved overhaul contract SS-PLAYABLE-01.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, and DESIGN.md
-->`,
          }}
        />
        <ThemeProvider>
          <AppShell>{children}</AppShell>
        </ThemeProvider>
      </body>
    </html>
  );
}
