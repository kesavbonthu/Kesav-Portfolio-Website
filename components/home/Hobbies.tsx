import { Camera, CookingPot, Footprints, Mountain } from "lucide-react";

const hobbies = [
  { label: "Running", icon: Footprints, color: "#f97316" },
  { label: "Photography", icon: Camera, color: "#a78bfa" },
  { label: "Cooking", icon: CookingPot, color: "#10b981" },
  { label: "Hiking", icon: Mountain, color: "#38bdf8" },
];

export default function Hobbies() {
  return (
    <section id="hobbies" aria-labelledby="hobbies-heading" className="mb-8 border-b border-[color:var(--portfolio-border)] pb-8">
      <h2 id="hobbies-heading" className="mono-label mb-4 text-[color:var(--portfolio-muted)]">Hobbies</h2>
      <ul className="flex flex-wrap gap-3">
        {hobbies.map(({ label, icon: Icon, color }) => (
          <li key={label} className="flex items-center gap-3 rounded-xl border border-[color:var(--portfolio-border)] bg-[color:var(--portfolio-panel)] px-4 py-3 text-sm font-medium">
            <span className="rounded-lg p-2" style={{ backgroundColor: `${color}20` }}><Icon size={19} style={{ color }} aria-hidden="true" /></span>
            {label}
          </li>
        ))}
      </ul>
    </section>
  );
}
