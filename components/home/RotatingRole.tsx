"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

const titles = [
  "Enterprise Platforms",
  "Healthcare AI",
  "Developer Automation",
  "Analytics Platform",
  "Release Automation",
  "Cross-functional Collaboration",
  "Internal Platform PM",
  "0 → 1 Products",
  "Business Strategy",
];
const slots = [-2, -1, 0, 1, 2];

function titleAt(position: number) {
  return titles[((position % titles.length) + titles.length) % titles.length];
}

export default function RotatingRole() {
  const [activeTitle, setActiveTitle] = useState(0);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    const timer = setInterval(() => {
      if (!document.hidden) setActiveTitle((current) => current + 1);
    }, 4200);
    return () => clearInterval(timer);
  }, [reduced]);
  const index = reduced ? 0 : activeTitle;
  return (
    <div className="title-switcher">
      <span className="sr-only">{titles.join(", ")}</span>
      <div className="title-frames" aria-hidden="true">
        {slots.map((slot) => (
          <div key={index + slot} className="title-slide" data-slot={slot}>
            <span>{titleAt(index + slot)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
