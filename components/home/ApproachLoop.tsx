"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

const steps = [
  { title: "Find the right problem", body: "Turn user research and workflow friction into clear product opportunities.", x: 180, y: 48 },
  { title: "Build with focus", body: "Prioritize the roadmap, define the MVP, and partner with engineering to ship.", x: 310, y: 258 },
  { title: "Measure what matters", body: "Use adoption, efficiency, and customer outcomes to guide the next iteration.", x: 50, y: 258 },
];

export default function ApproachLoop() {
  const diagram = useRef<SVGSVGElement>(null);
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!diagram.current) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.25 });
    observer.observe(diagram.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || reducedMotion) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setActive((step) => (step + 1) % steps.length);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [visible, reducedMotion]);

  const highlightedStep = reducedMotion ? -1 : active;

  return (
    <div className="approach-loop">
      <div className="approach-figure">
        <svg ref={diagram} className="approach-diagram" viewBox="0 0 360 306" aria-hidden="true">
          <path className="approach-track" d="M180 48 310 258H50Z" />
          <g className="approach-arrows">
            <path d="m-4-6 7 6-7 6" transform="translate(245 153) rotate(58)" />
            <path d="m-4-6 7 6-7 6" transform="translate(180 258) rotate(180)" />
            <path d="m-4-6 7 6-7 6" transform="translate(115 153) rotate(-58)" />
          </g>
          {steps.map(({ title, x, y }, index) => (
            <g key={title} className="approach-node" data-active={highlightedStep === index} transform={`translate(${x} ${y})`}>
              <circle className="approach-ring" r="30" />
              <circle className="approach-dot" r="23" />
              <text textAnchor="middle" dominantBaseline="central">{index + 1}</text>
            </g>
          ))}
        </svg>
      </div>
      <ol className="approach-list" aria-label="Repeating product approach">
        {steps.map(({ title, body }, index) => (
          <li key={title} data-active={highlightedStep === index}>
            <span className="approach-step" aria-hidden="true">{index + 1}</span>
            <div>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
