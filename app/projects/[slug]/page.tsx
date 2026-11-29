import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return project ? { title: project.title, description: project.summary } : {};
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <article className="portfolio-container case-study">
      <Link href={project.company ? "/#projects" : "/#ai-projects"} className="case-back">
        <ArrowLeft size={16} aria-hidden="true" />
        {project.company ? "Selected work" : "Personal projects"}
      </Link>
      <header>
        <h1 className="section-heading">{project.title}</h1>
        {project.company && <p className="work-company">{project.company}</p>}
        <p className="work-summary">{project.summary}</p>
      </header>
      {project.metrics.length > 0 && (
        <dl className="work-metrics case-metrics">
          {project.metrics.map(({ value, label }) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
      )}
      <section>
        <h2 className="text-xl font-semibold">My role</h2>
        <p className="work-summary">{project.role}</p>
      </section>
      {project.appUrl && (
        <a href={project.appUrl} target="_blank" rel="noopener noreferrer" className="hero-action hero-action-primary">
          Open app <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      )}
    </article>
  );
}
