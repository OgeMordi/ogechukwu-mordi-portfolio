"use client";

import { useRef } from "react";
import { Blossom } from "@/components/flowers";
import type { Folder } from "@/lib/folders";

/* A physical folder: back panel with tab, two sheets inside,
 * and a front flap hinged on its bottom edge. The whole body
 * tilts a few degrees toward the pointer for depth. */
export default function Folder3D({
  folder,
  open,
  onOpen,
  yaw = 0,
}: {
  folder: Folder;
  open: boolean;
  onOpen: () => void;
  /** resting turn, so the row of folders sits on a shallow arc */
  yaw?: number;
}) {
  const bodyRef = useRef<HTMLSpanElement>(null);

  const onMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    bodyRef.current?.style.setProperty("--tx", `${(x * 14).toFixed(2)}deg`);
    bodyRef.current?.style.setProperty("--ty", `${(-y * 10).toFixed(2)}deg`);
  };
  const onLeave = () => {
    bodyRef.current?.style.setProperty("--tx", "0deg");
    bodyRef.current?.style.setProperty("--ty", "0deg");
  };

  const vars = {
    "--f-base": folder.color.base,
    "--f-deep": folder.color.deep,
    "--yaw": `${yaw}deg`,
  } as React.CSSProperties;

  return (
    <button
      type="button"
      aria-pressed={open}
      aria-controls="folder-panel"
      onClick={onOpen}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="folder group flex w-full cursor-pointer flex-col items-center gap-4 text-center [container-type:inline-size] sm:gap-5"
      style={vars}
    >
      <span className="relative block w-full px-[4%] pt-[10%]">
        <span ref={bodyRef} className="folder-body block" style={{ "--tx": "0deg", "--ty": "0deg" } as React.CSSProperties}>
          <span className="folder-back block" />

          <span className="folder-paper p1 block">
            <span className="line block w-3/4" />
            <span className="line block w-1/2" />
          </span>
          <span className="folder-paper p2 block">
            <span
              className="inline-block rounded-[3px] px-[5%] py-[2%] font-mono font-medium leading-none"
              style={{
                fontSize: "clamp(7px, 5.2cqw, 13px)",
                color: folder.color.ink,
                boxShadow: `inset 0 0 0 1px color-mix(in oklch, ${folder.color.ink}, transparent 60%)`,
              }}
            >
              {folder.stamp}
            </span>
            <span className="line block w-5/6" />
            <span className="line block w-2/3" />
            <span className="line block w-3/4" />
          </span>

          <span className="folder-front block">
            {/* paper label on the flap */}
            <span
              className="folder-label absolute left-[8%] bottom-[14%] rounded-[4px] px-[6%] py-[3.5%] font-serif leading-none text-ink"
              style={{
                fontSize: "clamp(11px, 8.4cqw, 22px)",
                background: "oklch(0.995 0.004 350 / 0.92)",
                boxShadow: "0 1px 0 oklch(1 0 0), 0 1px 3px oklch(0.255 0.032 262 / 0.16)",
              }}
            >
              {folder.name === "Microsoft 365" ? "M365" : folder.name}
            </span>
            <Blossom
              sticker
              petal={folder.flower.petal}
              petals={folder.flower.petals}
              rotate={folder.id === "windows" ? -14 : 10}
              className="absolute right-[7%] top-[22%] drop-shadow-[0_2px_2px_oklch(0.255_0.032_262/0.18)]"
              style={{ width: "22%", height: "auto" }}
            />
          </span>
        </span>
        <span className="folder-shadow block" />
      </span>

      <span className="flex flex-col items-center gap-0.5">
        <span className={`font-serif text-[15px] leading-tight sm:text-xl ${open ? "text-ink" : "text-ink-2"}`}>{folder.name}</span>
        <span className="text-[13px] text-ink-3 max-sm:hidden">{folder.meta}</span>
      </span>
    </button>
  );
}
