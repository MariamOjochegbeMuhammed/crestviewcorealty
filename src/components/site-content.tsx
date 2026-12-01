import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Building2, Compass, Handshake, Home, Leaf, ShieldCheck } from "lucide-react";
import { Link } from "@tanstack/react-router";

import type { Project, PropertyReference } from "@/lib/crestview-content";
import { Button } from "@/components/ui/button";

export function PageHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="max-w-3xl">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="mt-5 font-display text-5xl leading-[0.98] text-foreground sm:text-6xl">{title}</h1>
      <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">{description}</p>
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-9 flex flex-col gap-5 md:mb-12 md:flex-row md:items-end md:justify-between">
      <div className="max-w-3xl">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="mt-4 font-display text-4xl leading-tight text-foreground sm:text-5xl">{title}</h2>
        {description ? <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">{description}</p> : null}
      </div>
      {action}
    </div>
  );
}

export function ConsultationCTA() {
  return (
    <section className="bg-brand-navy text-brand-paper">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-16 sm:px-8 md:flex-row md:items-center md:justify-between md:py-20">
        <div className="max-w-3xl">
          <p className="eyebrow eyebrow-light">A considered next step</p>
          <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">Your Next Property Move Starts Here.</h2>
          <p className="mt-4 max-w-2xl leading-7 text-brand-paper/75">
            Whether you’re buying, selling, leasing, or investing, our team is ready to help you make your next move with confidence.
          </p>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row md:flex-col xl:flex-row">
          <Button asChild variant="gold" size="lg">
            <Link to="/contact" hash="#booking">Schedule a Private Viewing <ArrowRight aria-hidden="true" /></Link>
          </Button>
          <Button asChild variant="heroOutline" size="lg">
            <Link to="/contact" hash="#inquiry">Request a Property Valuation</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group min-w-0 border border-brand-line bg-card">
      <Link to="/projects/$slug" params={{ slug: project.slug }} className="block" aria-label={`View ${project.title}`}>
        <div className="image-frame relative aspect-[1.28]">
          <img src={project.image} alt={project.imageAlt} width={1408} height={1056} loading="lazy" />
          <span className="absolute left-4 top-4 project-status bg-brand-paper/95">{project.status}</span>
        </div>
        <div className="p-5 sm:p-6">
          <p className="text-xs font-bold uppercase text-muted-foreground">{project.category}</p>
          <h3 className="mt-3 font-display text-3xl leading-tight text-foreground">{project.title}</h3>
          <p className="mt-3 text-sm text-muted-foreground">{project.location}</p>
          <p className="mt-4 text-xs leading-5 text-muted-foreground">Illustrative imagery — not a documentary project photograph.</p>
          <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-navy transition-colors group-hover:text-brand-gold">
            Explore project <ArrowUpRight aria-hidden="true" size={16} />
          </span>
        </div>
      </Link>
    </article>
  );
}

export function PropertyCard({ property }: { property: PropertyReference }) {
  return (
    <article className="group min-w-0 border border-brand-line bg-card">
      <Link to="/properties/$slug" params={{ slug: property.slug }} className="block" aria-label={`Explore the ${property.title} visual reference`}>
        <div className="image-frame relative aspect-[1.28]">
          <img src={property.image} alt={`${property.summary} Illustrative visual only.`} width={1408} height={1056} loading="lazy" />
          <span className="absolute left-4 top-4 project-status bg-brand-paper/95">{property.development.status}</span>
        </div>
        <div className="p-5 sm:p-6">
          <p className="text-xs font-bold uppercase text-muted-foreground">{property.type} · {property.development.category}</p>
          <h3 className="mt-3 font-display text-3xl leading-tight text-foreground">{property.title}</h3>
          <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
            <span aria-hidden="true">⌖</span>{property.development.location}
          </p>
          <p className="mt-4 text-xs leading-5 text-muted-foreground">Visual example only — not an available property or individual unit.</p>
          <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-navy transition-colors group-hover:text-brand-gold">
            View visual reference <ArrowUpRight aria-hidden="true" size={16} />
          </span>
        </div>
      </Link>
    </article>
  );
}

export function ServiceSymbol({ slug }: { slug: string }) {
  const icons = [Home, Building2, Compass, Handshake];
  const index = slug.includes("residential") ? 0 : slug.includes("commercial") ? 1 : slug.includes("development") ? 2 : 3;
  const Icon = icons[index] ?? ShieldCheck;
  return <Icon aria-hidden="true" className="size-6 text-brand-gold" strokeWidth={1.5} />;
}

export function AdvantageSymbol({ index }: { index: number }) {
  const icons = [ShieldCheck, Handshake, Compass, Building2, Leaf, Home];
  const Icon = icons[index] ?? ShieldCheck;
  return <Icon aria-hidden="true" className="size-6 text-brand-gold" strokeWidth={1.5} />;
}