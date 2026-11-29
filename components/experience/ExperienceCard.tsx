import Image from "next/image";
import type { Experience } from "@/data/experience";
import { assetPath } from "@/lib/asset-path";
import ExpandableExperience from "./ExpandableExperience";

const employerLogos: Record<string, { src: string; width: number; height: number }> = {
  "EndoMD Health": { src: "/endomd-logo.webp", width: 412, height: 112 },
  Citigroup: { src: "/citi-logo.jpg", width: 912, height: 588 },
};

export default function ExperienceCard({ exp }: { exp: Experience }) {
  const logo = employerLogos[exp.company];
  return (
    <ExpandableExperience
      label={`${exp.role} at ${exp.company}`}
      header={
        <>
          <span className="experience-logo" data-wordmark={exp.company === "EndoMD Health"}>
            {logo ? <Image {...logo} src={assetPath(logo.src)} alt={exp.company} /> : <span className="sr-only">{exp.company}</span>}
          </span>
          <h3 className="text-xl font-semibold">{exp.role}</h3>
          <p className="experience-period">{exp.period}</p>
        </>
      }
    >
      <p>{exp.summary}</p>
    </ExpandableExperience>
  );
}
