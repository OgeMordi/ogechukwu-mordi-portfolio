"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import LoadingState from "@/components/loading-state";
import type { Folder } from "@/lib/folders";

/* ─────────────────────────────────────────────────────────
 * FOLDER RUN — adapted from the supplied ToolChips component.
 * A folder's contents arrive as compact rows (icon, label,
 * inline chip). Hover a row to reveal its chevron; every row
 * expands to show detail. The closing chip row lists the
 * skills in the folder, with a link to the full CV.
 * ───────────────────────────────────────────────────────── */

const STEP_MS = 150;

const REDUCED = "(prefers-reduced-motion: reduce)";
function subscribeReduced(cb: () => void) {
  const mq = window.matchMedia(REDUCED);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
function usePrefersReducedMotion() {
  return useSyncExternalStore(subscribeReduced, () => window.matchMedia(REDUCED).matches, () => false);
}

export default function FolderRun({
  folder,
  onRunningChange,
}: {
  folder: Folder;
  onRunningChange?: (running: boolean) => void;
}) {
  const reduced = usePrefersReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);
  const [step, setStep] = useState(0);
  const [open, setOpen] = useState(true);
  const [openRows, setOpenRows] = useState<Set<number>>(new Set());
  const total = folder.rows.length + 1; // rows, then chips
  const done = reduced || step >= total;

  /* start streaming once the panel is on screen */
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          io.disconnect();
        }
      },
      { threshold: 0, rootMargin: "0px 0px -12% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!started || done) return;
    const t = setTimeout(() => setStep((s) => s + 1), step === 0 ? 420 : STEP_MS);
    return () => clearTimeout(t);
  }, [started, step, done]);

  useEffect(() => {
    onRunningChange?.(started && !done);
  }, [started, done, onRunningChange]);

  const shown = reduced ? folder.rows.length : step;

  const toggleRow = (i: number) =>
    setOpenRows((current) => {
      const next = new Set(current);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <div ref={rootRef} className="min-h-[300px] w-full pb-1">
      {/* run header: loader while streaming, then a collapsible summary */}
      <div className="flex h-8 items-center">
        {!done ? (
          started && <LoadingState label={`Opening ${folder.name}`} color={folder.color.ink} />
        ) : (
          <button
            type="button"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="-mx-1.5 flex w-fit items-center gap-1.5 rounded-control px-1.5 py-1 text-[13px] text-ink-2 transition-colors duration-100 hover:bg-hover-2"
            style={{ animation: reduced ? undefined : "fade-in 200ms ease-out both" }}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-200" style={{ transform: open ? "rotate(0deg)" : "rotate(-90deg)" }}>
              <path d="M6 9l6 6 6-6" />
            </svg>
            <span className="tabular-nums">{folder.summary}</span>
          </button>
        )}
      </div>

      <div className="grid transition-[grid-template-rows,opacity] duration-300" style={{ gridTemplateRows: open ? "1fr" : "0fr", opacity: open ? 1 : 0 }}>
        <div className="-mx-1 overflow-hidden px-1.5 pb-1">
          <div className="mt-1.5 flex flex-col gap-1">
            {folder.rows.slice(0, shown).map((row, i) => {
              const rowOpen = openRows.has(i);
              const Icon = row.icon;
              return (
                <div key={i} style={{ animation: reduced ? undefined : "fade-up 300ms cubic-bezier(0.23,1,0.32,1) both" }}>
                  <button
                    type="button"
                    aria-expanded={rowOpen}
                    onClick={() => toggleRow(i)}
                    className="group/row -mx-[3px] flex min-h-8 w-[calc(100%+6px)] min-w-0 items-center gap-2.5 rounded-control px-[3px] py-1 text-left transition-colors duration-100 hover:bg-hover-2 max-sm:flex-wrap max-sm:gap-y-1 max-sm:py-1.5"
                  >
                    <span className="relative flex size-4 shrink-0 items-center justify-center" style={{ color: folder.color.ink }}>
                      <Icon size={14} strokeWidth={2} className={`transition-opacity duration-100 group-hover/row:opacity-0 ${rowOpen ? "opacity-0" : ""}`} />
                      <svg
                        width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"
                        className={`absolute transition-[opacity,transform] duration-150 group-hover/row:opacity-100 ${rowOpen ? "opacity-100" : "opacity-0"}`}
                        style={{ transform: rowOpen ? "rotate(0deg)" : "rotate(-90deg)" }}
                      >
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </span>
                    <span className="w-[8.5rem] shrink-0 text-[13.5px] font-medium text-ink max-sm:w-auto max-sm:flex-1 max-sm:text-[13px]">{row.label}</span>
                    <span
                      className={`inline-flex min-h-6 min-w-0 flex-1 items-center rounded-chip bg-field px-2 text-[12.5px] text-ink-2 shadow-hairline transition-colors duration-100 group-hover/row:bg-surface sm:truncate max-sm:ml-[26px] max-sm:basis-full max-sm:py-0.5 ${row.mono ? "font-mono text-[12px]" : ""}`}
                    >
                      <span className="sm:truncate">{row.chip}</span>
                    </span>
                  </button>

                  {/* expanded detail */}
                  <div
                    className="grid transition-[grid-template-rows,opacity] duration-300"
                    style={{ gridTemplateRows: rowOpen ? "1fr" : "0fr", opacity: rowOpen ? 1 : 0, transitionTimingFunction: "cubic-bezier(0.23, 1, 0.32, 1)" }}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <div className="mt-0.5 mb-1.5 ml-2 flex flex-col gap-0.5 border-l border-line py-0.5 pl-4">
                        {row.detail.map((line) => (
                          <span key={line} className="text-[13px] leading-[1.6] text-ink-2">
                            {line}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* skill chips */}
          {(reduced || step >= total) && (
            <div className="mt-3 flex max-w-full flex-wrap gap-1.5 border-t border-line pt-3">
              {folder.tags.map((tag, i) => (
                <span
                  key={tag}
                  className="inline-flex h-7 items-center rounded-chip bg-surface px-2.5 text-[12.5px] text-ink shadow-btn"
                  style={{ animation: reduced ? undefined : `pop-in 250ms cubic-bezier(0.23,1,0.32,1) ${i * 45}ms both` }}
                >
                  {tag}
                </span>
              ))}
              <a
                href="/Ogechukwu-Mordi-CV.pdf"
                className="inline-flex h-7 items-center rounded-chip px-1.5 text-[12.5px] text-ink-3 underline decoration-transparent underline-offset-2 transition-colors duration-100 hover:text-ink-2 hover:decoration-current"
                style={{ animation: reduced ? undefined : `fade-in 300ms ease-out ${folder.tags.length * 45}ms both` }}
              >
                Full CV ↗
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
