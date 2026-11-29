"use client";

import { useId, useState, type ReactNode } from "react";
import { Minus, Plus } from "lucide-react";

export default function ExpandableExperience({ children, header, label }: { children: ReactNode; header: ReactNode; label: string }) {
  const [open, setOpen] = useState(false);
  const detailsId = useId();

  return (
    <article className="experience-entry">
      <div className="experience-row">
        {header}
        <button
          type="button"
          aria-expanded={open}
          aria-controls={detailsId}
          aria-label={`${open ? "Hide" : "Show"} description for ${label}`}
          onClick={() => setOpen((value) => !value)}
          className="experience-toggle"
        >
          {open ? <Minus aria-hidden="true" size={18} /> : <Plus aria-hidden="true" size={18} />}
        </button>
      </div>
      <div className="experience-description" id={detailsId} hidden={!open}>
        {children}
      </div>
    </article>
  );
}
