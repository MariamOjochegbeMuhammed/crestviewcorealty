import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  Handshake,
  Leaf,
  Search,
  ShieldCheck,
} from "lucide-react";

import heroImage from "@/assets/crestview-hero.jpg";
import {
  advantages,
  articleCategories,
  developmentStatuses,
  editorialArticles,
  mission,
  primaryNavigation,
  projectCategoryFilters,
  projectStatusFilters,
  projects,
  propertyCategoryFilters,
  propertyListings,
  propertyTypes,
  services,
  vision,
} from "@/lib/crestview-content";
import { Button } from "@/components/ui/button";
import {
  AdvantageSymbol,
  ConsultationCTA,
  PageHeading,
  ProjectCard,
  PropertyCard,
  SectionHeading,
  ServiceSymbol,
} from "@/components/site-content";

const displayCategories = [
  "All Properties",
  "Residential",
  "Commercial",
  "Luxury",
  "Investment",
] as const;

function HomepageHero() {
  return (
    <section className="hero-stage">
      <img
        className="hero-image"
        src={heroImage}
        alt="Illustrative contemporary waterfront home at the water’s edge."
        width={1920}
        height={1200}
        fetchPriority="high"
      />
      <div className="hero-scrim" aria-hidden="true" />
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="hero-copy">
          <p className="eyebrow eyebrow-light">Crestview &amp; Co. Realty</p>
          <h1 className="mt-5 max-w-3xl font-display text-6xl leading-[0.94] text-brand-paper sm:text-7xl">
            Elevating Spaces.<br />Anchoring Futures.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-brand-paper/85 sm:text-lg sm:leading-8">
            Discover exceptional properties, intelligent investments, and thoughtfully developed spaces designed to shape the future of modern living.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="gold" size="lg">
              <Link to="/properties">Explore Properties <ArrowRight aria-hidden="true" /></Link>
            </Button>
            <Button asChild variant="heroOutline" size="lg">
              <Link to="/contact" hash="#booking">Schedule a Private Viewing</Link>
            </Button>
          </div>
          <p className="mt-7 text-xs text-brand-paper/70">Illustrative architectural imagery · no depicted address is represented.</p>
        </div>
      </div>
    </section>
  );
}

function IntroductionSection() {
  return (
    <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 md:grid-cols-[1.05fr_0.95fr] md:items-center md:gap-16 md:py-28">
      <div className="image-frame relative aspect-[1.08]">
        <img
          src={heroImage}
          alt="Illustrative contemporary waterfront residence, used as an architectural visual reference."
          width={1920}
          height={1200}
          loading="lazy"
          className="object-[64%_center]"
        />
        <span className="absolute bottom-4 left-4 bg-brand-paper/95 px-3 py-2 text-xs text-foreground">Architectural visual reference</span>
      </div>
      <div className="py-2">
        <p className="eyebrow">A different point of view</p>
        <h2 className="mt-5 font-display text-5xl leading-[1.02] text-foreground sm:text-6xl">Real Estate Excellence, Redefined.</h2>
        <p className="mt-6 text-base leading-8 text-muted-foreground">
          Crestview &amp; Co. Realty is a forward-thinking real estate company committed to exceptional property experiences through transparency, strategic advisory, innovative development, and personalized service.
        </p>
        <p className="mt-4 text-base leading-8 text-muted-foreground">
          We believe each property decision deserves more than a transaction. It deserves clarity, context and care.
        </p>
        <Button asChild variant="outline" className="mt-7">
          <Link to="/about">Discover Crestview <ArrowRight aria-hidden="true" /></Link>
        </Button>
      </div>
    </section>
  );
}

function HomeServicesSection() {
  return (
    <section className="bg-brand-soft">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-24">
        <SectionHeading
          eyebrow="Considered from every angle"
          title="Advice and expertise for what comes next."
          description="From a first conversation to long-term stewardship, each service starts with your goals."
          action={(
            <Button asChild variant="outline">
              <Link to="/services">Explore services <ArrowRight aria-hidden="true" /></Link>
            </Button>
          )}
        />
        <div className="grid gap-x-8 md:grid-cols-2">
          {services.map((service, index) => (
            <article key={service.slug} className="border-t border-brand-line py-7">
              <div className="flex items-start gap-5">
                <span className="mt-1 grid size-12 shrink-0 place-items-center border border-brand-line bg-background">
                  <ServiceSymbol slug={service.slug} />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase text-muted-foreground">0{index + 1}</p>
                  <h3 className="mt-2 font-display text-3xl leading-tight text-foreground">{service.name}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">{service.summary}</p>
                  <Link to="/services" hash={`#${service.slug}`} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-navy hover:text-brand-gold">
                    Learn more <ArrowUpRight aria-hidden="true" size={16} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function AdvantagesSection() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-24">
      <SectionHeading
        eyebrow="The Crestview difference"
        title="A more considered way forward."
        description="A clear point of view, grounded in the commitments we bring to each client and every place."
      />
      <div className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
        {advantages.map((advantage, index) => (
          <article key={advantage.title} className="border-t border-brand-line py-7">
            <AdvantageSymbol index={index} />
            <h3 className="mt-4 font-display text-2xl text-foreground">{advantage.title}</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{advantage.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function HomePage() {
  return (
    <main>
      <HomepageHero />
      <IntroductionSection />

      <section className="bg-card">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-24">
          <SectionHeading
            eyebrow="A considered selection"
            title="A closer look at what could be."
            description="Visual references drawn from the three developments in the supplied brief. They are not active property listings or available units."
            action={(
              <Button asChild variant="outline">
                <Link to="/properties">View property references <ArrowRight aria-hidden="true" /></Link>
              </Button>
            )}
          />
          <div className="grid gap-5 md:grid-cols-3">
            {propertyListings.map((property) => <PropertyCard key={property.slug} property={property} />)}
          </div>
        </div>
      </section>

      <HomeServicesSection />

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-24">
        <SectionHeading
          eyebrow="Places with purpose"
          title="Projects shaped around the way people live and work."
          description="Three developments supplied by Crestview & Co. Realty, presented with illustrative imagery clearly distinguished from documentary photography."
          action={(
            <Button asChild variant="outline">
              <Link to="/projects">View all projects <ArrowRight aria-hidden="true" /></Link>
            </Button>
          )}
        />
        <div className="grid gap-5 md:grid-cols-3">
          {projects.map((project) => <ProjectCard key={project.slug} project={project} />)}
        </div>
      </section>

      <AdvantagesSection />

      <section className="bg-brand-soft">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 md:grid-cols-2 md:gap-16 md:py-24">
          <article>
            <p className="eyebrow">Our vision</p>
            <h2 className="mt-5 font-display text-4xl leading-tight text-foreground">A place to thrive, for generations.</h2>
            <p className="mt-5 text-base leading-8 text-muted-foreground">{vision}</p>
          </article>
          <article className="border-t border-brand-line pt-8 md:border-l md:border-t-0 md:pl-12 md:pt-0">
            <p className="eyebrow">Our mission</p>
            <h2 className="mt-5 font-display text-4xl leading-tight text-foreground">Real estate, made more rewarding.</h2>
            <p className="mt-5 text-base leading-8 text-muted-foreground">{mission}</p>
          </article>
        </div>
      </section>

      <ConsultationCTA />
    </main>
  );
}

export function AboutPage() {
  return (
    <main>
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24">
        <PageHeading
          eyebrow="About Crestview & Co. Realty"
          title="Real Estate Excellence, Redefined."
          description="We are a forward-thinking real estate company committed to exceptional property experiences through transparency, strategic advisory, innovative development, and personalized services."
        />
      </section>

      <section className="bg-brand-navy text-brand-paper">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[0.8fr_1.2fr] md:items-center md:py-24">
          <div>
            <p className="eyebrow eyebrow-light">Our philosophy</p>
            <h2 className="mt-5 font-display text-4xl leading-tight sm:text-5xl">People first. Places with purpose.</h2>
          </div>
          <p className="text-lg leading-8 text-brand-paper/80">
            We believe a property journey should feel informed, considered and personal. Our approach brings the right questions to the surface, makes the process easier to understand, and keeps each decision connected to what matters to you.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 md:grid-cols-[0.95fr_1.05fr] md:items-center md:py-24">
        <div className="image-frame aspect-[1.08]">
          <img src={heroImage} alt="Illustrative contemporary residence and landscape, used as a visual reference." width={1920} height={1200} loading="lazy" className="object-[63%_center]" />
        </div>
        <div>
          <p className="eyebrow">A professional approach</p>
          <h2 className="mt-5 font-display text-4xl leading-tight sm:text-5xl">Clarity in every conversation.</h2>
          <div className="mt-7 space-y-5 text-base leading-8 text-muted-foreground">
            <p>We take time to understand the brief before recommending a direction. It begins with listening and a practical understanding of each client’s goals.</p>
            <p>From residential and commercial advisory to development and ongoing management, we aim to make the details visible and the next step clear.</p>
            <p>We are committed to transparency about what is confirmed, what is illustrative, and what still needs to be established.</p>
          </div>
        </div>
      </section>

      <section className="bg-card">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-24">
          <SectionHeading eyebrow="What guides us" title="Principles that hold their value." />
          <div className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {advantages.map((value, index) => (
              <article key={value.title} className="border-t border-brand-line py-7">
                <AdvantageSymbol index={index} />
                <h3 className="mt-4 font-display text-2xl">{value.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{value.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-24">
        <SectionHeading
          eyebrow="A longer view"
          title="Innovation in service of lasting places."
          description="We believe good real estate thinking considers not only the moment of a transaction, but the daily life and long-term stewardship of a place."
        />
        <div className="grid gap-7 md:grid-cols-3">
          {[
            { icon: Compass, title: "Purposeful advisory", text: "We bring context, thoughtful questions and a clear process to each property conversation." },
            { icon: Leaf, title: "Sustainable thinking", text: "We encourage attention to resources, landscape, longevity and the real needs of a community." },
            { icon: Handshake, title: "Personal commitment", text: "We aim to build trust through transparent communication and service shaped around each client." },
          ].map(({ icon: Icon, title, text }) => (
            <article key={title} className="section-rule py-6">
              <Icon aria-hidden="true" className="size-6 text-brand-gold" strokeWidth={1.5} />
              <h3 className="mt-4 font-display text-2xl">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-brand-soft">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 md:grid-cols-2 md:py-24">
          <article>
            <p className="eyebrow">Vision</p>
            <h2 className="mt-5 font-display text-4xl leading-tight">A future made to last.</h2>
            <p className="mt-5 text-base leading-8 text-muted-foreground">{vision}</p>
          </article>
          <article className="border-t border-brand-line pt-8 md:border-l md:border-t-0 md:pl-12 md:pt-0">
            <p className="eyebrow">Mission</p>
            <h2 className="mt-5 font-display text-4xl leading-tight">A more rewarding journey.</h2>
            <p className="mt-5 text-base leading-8 text-muted-foreground">{mission}</p>
          </article>
        </div>
      </section>

      <ConsultationCTA />
    </main>
  );
}

export function PropertiesPage() {
  const [category, setCategory] = useState<(typeof displayCategories)[number]>("All Properties");
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("");
  const [type, setType] = useState<(typeof propertyTypes)[number]>("All property types");
  const [status, setStatus] = useState<(typeof developmentStatuses)[number]>("All development statuses");
  const cleanQuery = query.trim().toLowerCase();
  const cleanLocation = location.trim().toLowerCase();
  const filteredProperties = propertyListings.filter((property) => {
    const categoryMatches = category === "All Properties" || property.categories.some((entry) => entry === category);
    const queryMatches = cleanQuery.length === 0 || `${property.title} ${property.development.title} ${property.development.location} ${property.type}`.toLowerCase().includes(cleanQuery);
    const locationMatches = cleanLocation.length === 0 || property.development.location.toLowerCase().includes(cleanLocation);
    const typeMatches = type === "All property types" || property.type === type;
    const statusMatches = status === "All development statuses" || property.development.status === status;
    return categoryMatches && queryMatches && locationMatches && typeMatches && statusMatches;
  });

  return (
    <main>
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24">
        <PageHeading
          eyebrow="Property references"
          title="Find a place to imagine."
          description="Explore illustrative visual references drawn from the supplied development brief. No individual property, unit availability, price or address has been supplied or verified."
        />
      </section>

      <section className="bg-card">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 md:py-16">
          <div className="grid gap-5 border-b border-brand-line pb-8 lg:grid-cols-[1.1fr_0.9fr_0.8fr_0.8fr] lg:items-end">
            <label className="form-label">
              Search references
              <span className="relative mt-2 block">
                <Search aria-hidden="true" className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <input className="field-control pl-10" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Name, type or development" />
              </span>
            </label>
            <label className="form-label">
              Location
              <input className="field-control mt-2" value={location} onChange={(event) => setLocation(event.target.value)} placeholder="Search a supplied district" />
            </label>
            <label className="form-label">
              Property type
              <select className="field-control mt-2" value={type} onChange={(event) => setType(event.target.value as (typeof propertyTypes)[number])}>
                {propertyTypes.map((option) => <option key={option}>{option}</option>)}
              </select>
            </label>
            <label className="form-label">
              Development status
              <select className="field-control mt-2" value={status} onChange={(event) => setStatus(event.target.value as (typeof developmentStatuses)[number])}>
                {developmentStatuses.map((option) => <option key={option}>{option}</option>)}
              </select>
            </label>
          </div>

          <div className="flex flex-wrap gap-2 py-6" aria-label="Filter by property category">
            {displayCategories.map((option) => (
              <Button
                key={option}
                type="button"
                variant={category === option ? "gold" : "outline"}
                size="sm"
                aria-pressed={category === option}
                onClick={() => setCategory(option)}
              >
                {option}
              </Button>
            ))}
          </div>

          <p className="mb-5 text-sm text-muted-foreground" aria-live="polite">
            {filteredProperties.length} illustrative {filteredProperties.length === 1 ? "reference" : "references"}
          </p>
          {filteredProperties.length ? (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filteredProperties.map((property) => <PropertyCard key={property.slug} property={property} />)}
            </div>
          ) : (
            <div className="border-t border-brand-line py-14">
              <h2 className="font-display text-3xl">No references match those filters.</h2>
              <p className="mt-3 text-sm text-muted-foreground">Try a different search or reset the filters to see all supplied examples.</p>
              <Button type="button" variant="outline" className="mt-5" onClick={() => { setCategory("All Properties"); setQuery(""); setLocation(""); setType("All property types"); setStatus("All development statuses"); }}>
                Reset filters
              </Button>
            </div>
          )}
        </div>
      </section>
      <ConsultationCTA />
    </main>
  );
}

export function ServicesPage() {
  return (
    <main>
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24">
        <PageHeading
          eyebrow="How we help"
          title="Real estate, thoughtfully connected."
          description="Bespoke representation, strategic guidance and considered stewardship for every stage of a property journey."
        />
      </section>

      {services.map((service, index) => (
        <section key={service.slug} id={service.slug} className={index % 2 === 0 ? "bg-card" : "bg-brand-soft"}>
          <div className={`mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 md:grid-cols-2 md:items-center md:gap-16 md:py-20 ${index % 2 !== 0 ? "md:[&>div:first-child]:order-2" : ""}`}>
            <div className="image-frame aspect-[1.18]">
              <img src={service.image} alt={service.imageAlt} width={1408} height={1056} loading="lazy" />
            </div>
            <div>
              <p className="eyebrow">Service 0{index + 1}</p>
              <div className="mt-5 flex items-start gap-4">
                <ServiceSymbol slug={service.slug} />
                <h2 className="font-display text-4xl leading-tight text-foreground sm:text-5xl">{service.name}</h2>
              </div>
              <p className="mt-5 text-base leading-8 text-muted-foreground">{service.summary}</p>
              <h3 className="mt-7 font-semibold text-foreground">Our approach</h3>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">{service.approach}</p>
              <Button asChild variant="outline" className="mt-7">
                <Link to="/contact" hash="#inquiry">Discuss this service <ArrowRight aria-hidden="true" /></Link>
              </Button>
            </div>
          </div>
        </section>
      ))}

      <ConsultationCTA />
    </main>
  );
}

export function ProjectsPage() {
  const [category, setCategory] = useState<(typeof projectCategoryFilters)[number]>("All Projects");
  const [status, setStatus] = useState<(typeof projectStatusFilters)[number]>("All Statuses");
  const selectedCategory = category === "Master-Planned Communities" ? "Master-Planned Community" : category;
  const filteredProjects = projects.filter((project) => {
    const categoryMatches = category === "All Projects" || project.category === selectedCategory;
    const statusMatches = status === "All Statuses" || project.status === status;
    return categoryMatches && statusMatches;
  });

  return (
    <main>
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24">
        <PageHeading
          eyebrow="Developments & portfolio"
          title="Spaces with a sense of possibility."
          description="Explore the three developments supplied in the brief, with their stated status, locations and specifications. Images are illustrative architectural references, not verified project photography."
        />
      </section>
      <section className="bg-card">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 md:py-16">
          <div className="grid gap-8 border-b border-brand-line pb-8 lg:grid-cols-2">
            <div>
              <p className="mb-3 text-xs font-bold uppercase text-muted-foreground">Project category</p>
              <div className="flex flex-wrap gap-2">
                {projectCategoryFilters.map((option) => (
                  <Button key={option} type="button" variant={category === option ? "gold" : "outline"} size="sm" aria-pressed={category === option} onClick={() => setCategory(option)}>{option}</Button>
                ))}
              </div>
            </div>
            <div>
              <p className="mb-3 text-xs font-bold uppercase text-muted-foreground">Development status</p>
              <div className="flex flex-wrap gap-2">
                {projectStatusFilters.map((option) => (
                  <Button key={option} type="button" variant={status === option ? "gold" : "outline"} size="sm" aria-pressed={status === option} onClick={() => setStatus(option)}>{option}</Button>
                ))}
              </div>
            </div>
          </div>
          <p className="my-5 text-sm text-muted-foreground" aria-live="polite">{filteredProjects.length} {filteredProjects.length === 1 ? "development" : "developments"}</p>
          {filteredProjects.length ? (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project) => <ProjectCard key={project.slug} project={project} />)}
            </div>
          ) : (
            <div className="border-t border-brand-line py-12">
              <p className="font-display text-3xl">No projects match that combination.</p>
              <Button type="button" variant="outline" className="mt-5" onClick={() => { setCategory("All Projects"); setStatus("All Statuses"); }}>Reset filters</Button>
            </div>
          )}
        </div>
      </section>
      <ConsultationCTA />
    </main>
  );
}

function articleReadingTime(article: (typeof editorialArticles)[number]) {
  const wordCount = article.sections.reduce((total, section) => total + section.body.split(/\s+/).filter(Boolean).length, 0);
  return Math.max(1, Math.ceil(wordCount / 180));
}

export function InsightsPage() {
  const [category, setCategory] = useState<(typeof articleCategories)[number]>("All Topics");
  const visibleArticles = editorialArticles.filter((article) => category === "All Topics" || article.category === category);

  return (
    <main>
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24">
        <PageHeading
          eyebrow="The reading room"
          title="Perspective for the next decision."
          description="Practical, considered reading for property conversations. The pieces below are editorial previews, not published company research or current market reporting."
        />
      </section>
      <section className="bg-card">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 md:py-16">
          <div className="flex flex-wrap gap-2 border-b border-brand-line pb-7" aria-label="Filter editorial topics">
            {articleCategories.map((option) => (
              <Button key={option} type="button" variant={category === option ? "gold" : "outline"} size="sm" aria-pressed={category === option} onClick={() => setCategory(option)}>{option}</Button>
            ))}
          </div>
          <div className="grid gap-x-6 gap-y-12 pt-9 md:grid-cols-2 lg:grid-cols-3">
            {visibleArticles.map((article) => (
              <article key={article.slug} className="group min-w-0">
                <Link to="/insights/$slug" params={{ slug: article.slug }} className="block" aria-label={`Read preview: ${article.title}`}>
                  <div className="image-frame relative aspect-[1.3]">
                    <img src={article.image} alt={article.imageAlt} width={1408} height={1056} loading="lazy" />
                    <span className="absolute left-4 top-4 project-status bg-brand-paper/95">Editorial preview</span>
                  </div>
                  <p className="mt-5 text-xs font-bold uppercase text-muted-foreground">{article.category}</p>
                  <h2 className="mt-3 font-display text-3xl leading-tight text-foreground">{article.title}</h2>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">{article.excerpt}</p>
                  <p className="mt-4 text-xs text-muted-foreground">Not yet published · {articleReadingTime(article)} min read</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-navy transition-colors group-hover:text-brand-gold">
                    Read preview <ArrowUpRight aria-hidden="true" size={16} />
                  </span>
                </Link>
              </article>
            ))}
          </div>
          {visibleArticles.length === 0 ? (
            <div className="border-t border-brand-line py-12">
              <p className="font-display text-3xl">No editorial preview in this topic yet.</p>
              <p className="mt-3 text-sm text-muted-foreground">Choose another topic to continue reading.</p>
            </div>
          ) : null}
        </div>
      </section>
      <ConsultationCTA />
    </main>
  );
}