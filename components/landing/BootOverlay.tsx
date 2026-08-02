"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

const LINES = [
  "STUDENT STAT // BOOT",
  "CRT.MATTE ............ OK",
  "SYNTH.REGISTER ....... OK",
  "LOADOUT.STORE ........ OK",
  "QUEST.PATH ........... READY",
];

const SESSION_KEY = "student-stat-boot-seen";

export function BootOverlay() {
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [lineCount, setLineCount] = useState(0);

  useEffect(() => {
    if (sessionStorage.getItem(SESSION_KEY)) return;
    setVisible(true);
  }, []);

  useEffect(() => {
    if (!visible) return;
    if (reduce) {
      setLineCount(LINES.length);
      const t = window.setTimeout(() => {
        sessionStorage.setItem(SESSION_KEY, "1");
        setVisible(false);
      }, 600);
      return () => window.clearTimeout(t);
    }

    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setLineCount(i);
      if (i >= LINES.length) {
        window.clearInterval(id);
        window.setTimeout(() => {
          sessionStorage.setItem(SESSION_KEY, "1");
          setVisible(false);
        }, 480);
      }
    }, 280);
    return () => window.clearInterval(id);
  }, [visible, reduce]);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-void"
      role="status"
      aria-live="polite"
      aria-label="System boot"
    >
      <div className="w-full max-w-md border border-line bg-panel px-6 py-8 nebula-wash">
        <p className="data-label text-signal">BOOT SEQUENCE</p>
        <ul className="mt-6 space-y-2 font-mono text-sm text-ink">
          {LINES.slice(0, lineCount).map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <div className="matte-meter mt-8">
          <span
            style={{
              transform: `scaleX(${Math.max(lineCount / LINES.length, 0.08)})`,
            }}
          />
        </div>
      </div>
    </div>
  );
}
