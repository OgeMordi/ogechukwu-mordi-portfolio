"use client";

import { useCallback, useState } from "react";
import Folder3D from "@/components/folder-3d";
import FolderRun from "@/components/folder-run";
import { BorderBeam } from "@/components/ui/border-beam";
import { FOLDERS, type Folder } from "@/lib/folders";

export default function FolderSection() {
  const [activeId, setActiveId] = useState<Folder["id"]>("azure");
  const [running, setRunning] = useState(false);
  const active = FOLDERS.find((f) => f.id === activeId)!;
  const onRunningChange = useCallback((r: boolean) => setRunning(r), []);

  return (
    <div>
      <div role="group" aria-label="Folders" className="mx-auto grid max-w-[860px] grid-cols-3 gap-3 sm:gap-10">
        {FOLDERS.map((f, i) => (
          <Folder3D key={f.id} folder={f} yaw={[11, 0, -11][i]} open={f.id === activeId} onOpen={() => setActiveId(f.id)} />
        ))}
      </div>

      {/* the sheet pulled out of the open folder */}
      <div className="relative mx-auto mt-14 max-w-[720px] sm:mt-16">
        <span
          aria-hidden
          className="absolute left-5 top-0 h-7 w-28 -translate-y-[calc(100%-1px)] rounded-t-[10px] sm:left-7"
          style={{
            background: `linear-gradient(180deg, color-mix(in oklch, ${active.color.base}, white 20%), ${active.color.base})`,
            boxShadow: "inset 0 1px 0 oklch(1 0 0 / 0.7)",
            transition: "background 300ms ease",
          }}
        />
        <section
          id="folder-panel"
          aria-label={`${active.name} folder`}
          className="relative overflow-hidden rounded-2xl bg-surface px-4 pt-4 pb-5 shadow-overlay sm:px-7 sm:pt-5 sm:pb-6"
        >
          <FolderRun key={active.id} folder={active} onRunningChange={onRunningChange} />
          {running && (
            <BorderBeam size={90} duration={2.4} borderWidth={1.5} colorFrom={active.color.deep} colorTo={active.color.ink} />
          )}
        </section>
      </div>
    </div>
  );
}
