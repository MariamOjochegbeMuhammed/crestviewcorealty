import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, Clock3, MapPin, Phone } from "lucide-react";

import { articleCategories, editorialArticles, projects, propertyListings, siteContact } from "@/lib/crestview-content";
import { Button } from "@/components/ui/button";
import { ConsultationForm, ContactForm } from "@/components/contact-forms";
import { ImageGallery, type GalleryImage } from "@/components/image-gallery";
import { ConsultationCTA, PageHeading, ProjectCard, SectionHeading } from "@/components/site-content";

function estimatedMinutes(text: string[]) {
  const words = text.join(" ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 180));
}

function visualReferenceGallery(name: string): GalleryImage[] {
  return projects.map((project) => ({
    src: project.image,
    alt: `Illustrative ${project.category.toLowerCase()} architecture reference; no documentary photographs were supplied for ${name}.`,
    caption: "Illustrative architecture reference · not a documentary project photograph.",
    width: 1408,
    height: 1056,
  }));
}

export function ProjectDetailPage({ slug }: { slug: string }) {
  const project = projects.find((item) => item.slug === slug);
  if (!project) {
    return (
      <main className="mx-auto min-h-[65vh] max-w-7xl px-5 py-20 sm:px-8">
        <PageHeading eyebrow="Project not found" title="Let’s find another place to explore." description="That project could not be found in the supplied portfolio." />
        <Button asChild variant="outline" className="mt-8"><Link to="/projects"><ArrowLeft aria-hidden="true" /> All projects</Link></Button>
      </main>
    );
  }

  const related = projects.filter((item) => item.slug !== project.slug);

  return (
    <main>
      <section className="bg-brand-navy text-brand-paper">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 md:py-16">
          <Button asChild variant="heroOutline" size="sm"><Link to="/projects"><ArrowLeft aria-hidden="true" /> All projects</Link></Button>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <span className="project-status">{project.status}</span>
            <span className="text-xs uppercase text-brand-paper/70">{project.category}</span>
          </div>
          <h1 className="mt-5 max-w-4xl font-display text-5xl leading-[0.98] sm:text-7xl">{project.title}</h1>
          <p className="mt-5 flex items-center gap-2 text-sm text-brand-paper/75"><MapPin aria-hidden="true" size={16} />{project.location}</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8 md:py-14">
        <div className="image-frame relative aspect-[1.8]">
          <img src={project.image} alt={project.imageAlt} width={1408} height={1056} />
          <span className="absolute bottom-4 left-4 bg-brand-paper/95 px-3 py-2 text-xs text-foreground">Illustrative imagery · not documentary project photography</span>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 pb-16 sm:px-8 md:grid-cols-[1.2fr_0.8fr] md:gap-16 md:pb-24">
        <div>
          <p className="eyebrow">Project overview</p>
          <h2 className="mt-4 font-display text-4xl">A place with a point of view.</h2>
          <p className="mt-5 max-w-3xl text-base leading-8 text-muted-foreground">{project.overview}</p>
          <p className="mt-5 border-l-2 border-brand-gold pl-4 text-sm leading-6 text-muted-foreground">
            Details shown here come from the supplied project brief. Architectural imagery is illustrative; no documentary project photographs were provided.
          </p>
        </div>
        <div className="border-t border-brand-line pt-6 md:border-t-0 md:pt-0">
          <p className="eyebrow">At a glance</p>
          <dl className="mt-5 space-y-4">
            <div className="border-b border-brand-line pb-4">
              <dt className="text-xs font-bold uppercase text-muted-foreground">Location</dt>
              <dd className="mt-2 text-base text-foreground">{project.location}</dd>
            </div>
            <div className="border-b border-brand-line pb-4">
              <dt className="text-xs font-bold uppercase text-muted-foreground">Status</dt>
              <dd className="mt-2 text-base text-foreground">{project.status}</dd>
            </div>
            <div>
              <dt className="text-xs font-bold uppercase text-muted-foreground">Specifications</dt>
              <dd className="mt-3 space-y-2">
                {project.specifications.map((specification) => <p key={specification} className="text-sm leading-6 text-foreground">{specification}</p>)}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="bg-brand-soft">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-20">
          <SectionHeading eyebrow="Project highlights" title="Considered in the details." />
          <div className="grid gap-x-10 sm:grid-cols-2">
            {project.highlights.map((highlight, index) => (
              <article key={highlight} className="border-t border-brand-line py-5">
                <p className="text-xs font-bold uppercase text-muted-foreground">0{index + 1}</p>
                <h3 className="mt-2 font-display text-2xl">{highlight}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-20">
        <SectionHeading eyebrow="Visual references" title="A gallery of architectural ideas." description="These illustrations show broad architectural references only. They are not verified photographs or representations of the completed development." />
        <ImageGallery images={visualReferenceGallery(project.title)} label={`${project.title} visual reference`} />
      </section>

      <section className="bg-brand-soft">
        <div className="mx-auto max-w-4xl px-5 py-16 text-center sm:px-8 md:py-20">
          <p className="eyebrow justify-center">Continue the conversation</p>
          <h2 className="mt-5 font-display text-4xl sm:text-5xl">Interested in learning more?</h2>
          <p className="mx-auto mt-4 max-w-2xl leading-7 text-muted-foreground">Ask our team about this development. Specific availability and pricing were not supplied in the project brief.</p>
          <Button asChild variant="gold" size="lg" className="mt-7"><Link to="/contact" hash="#inquiry">Enquire about this project <ArrowUpRight aria-hidden="true" /></Link></Button>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-20">
        <SectionHeading eyebrow="Explore further" title="More from Crestview & Co." />
        <div className="grid gap-5 md:grid-cols-2">
          {related.map((item) => <ProjectCard key={item.slug} project={item} />)}
        </div>
      </section>
      <ConsultationCTA />
    </main>
  );
}

export function PropertyDetailPage({ slug }: { slug: string }) {
  const property = propertyListings.find((item) => item.slug === slug);
  if (!property) {
    return (
      <main className="mx-auto min-h-[65vh] max-w-7xl px-5 py-20 sm:px-8">
        <PageHeading eyebrow="Reference not found" title="Let’s explore another visual." description="That visual reference is not part of the supplied development brief." />
        <Button asChild variant="outline" className="mt-8"><Link to="/properties"><ArrowLeft aria-hidden="true" /> All property references</Link></Button>
      </main>
    );
  }

  return (
    <main>
      <section className="bg-brand-navy text-brand-paper">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 md:py-16">
          <Button asChild variant="heroOutline" size="sm"><Link to="/properties"><ArrowLeft aria-hidden="true" /> All property references</Link></Button>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <span className="project-status">Illustrative reference</span>
            <span className="text-xs uppercase text-brand-paper/70">{property.type} · {property.development.status}</span>
          </div>
          <h1 className="mt-5 max-w-4xl font-display text-5xl leading-[0.98] sm:text-7xl">{property.title}</h1>
          <p className="mt-5 font-display text-2xl text-brand-paper/75">{property.development.title}</p>
          <p className="mt-4 flex items-center gap-2 text-sm text-brand-paper/75"><MapPin aria-hidden="true" size={16} />{property.development.location}</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8 md:py-14">
        <div className="image-frame relative aspect-[1.8]">
          <img src={property.image} alt={`Illustrative ${property.type.toLowerCase()} architecture reference. This is not an available property.`} width={1408} height={1056} />
          <span className="absolute bottom-4 left-4 bg-brand-paper/95 px-3 py-2 text-xs text-foreground">Visual example only · no individual unit shown</span>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 pb-16 sm:px-8 md:grid-cols-[1.1fr_0.9fr] md:gap-16 md:pb-20">
        <div>
          <p className="eyebrow">About this visual reference</p>
          <h2 className="mt-4 font-display text-4xl">An architectural starting point.</h2>
          <p className="mt-5 text-base leading-8 text-muted-foreground">{property.summary} The supplied information describes the development as a whole; it does not identify a specific unit for sale or lease.</p>
          <p className="mt-5 border-l-2 border-brand-gold pl-4 text-sm leading-6 text-muted-foreground">No unit-specific price, address or availability was supplied. This page is not a property listing.</p>
        </div>
        <div className="border-t border-brand-line pt-6 md:border-t-0 md:pt-0">
          <p className="eyebrow">Supplied development facts</p>
          <p className="mt-4 text-xl font-semibold">{property.development.title}</p>
          <p className="mt-2 text-sm text-muted-foreground">{property.development.category} · {property.development.status} · {property.development.location}</p>
          <ul className="mt-5 space-y-3">
            {property.development.specifications.map((specification) => <li key={specification} className="border-b border-brand-line pb-3 text-sm text-foreground">{specification}</li>)}
          </ul>
        </div>
      </section>

      <section className="bg-brand-soft">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-20">
          <SectionHeading eyebrow="Visual gallery" title="Architectural references, not listings." description="The following images are illustrative references only; no photographs of an individual unit were supplied." />
          <ImageGallery images={visualReferenceGallery(property.title)} label={`${property.title} visual reference`} />
          <div className="mt-8">
            <Button asChild variant="gold" size="lg"><Link to="/contact" hash="#inquiry">Discuss a similar property <ArrowRight aria-hidden="true" /></Link></Button>
          </div>
        </div>
      </section>
      <ConsultationCTA />
    </main>
  );
}

export function ArticleDetailPage({ slug }: { slug: string }) {
  const article = editorialArticles.find((item) => item.slug === slug);
  if (!article) {
    return (
      <main className="mx-auto min-h-[65vh] max-w-7xl px-5 py-20 sm:px-8">
        <PageHeading eyebrow="Reading room" title="This preview is not available." description="Choose another editorial preview from the reading room." />
        <Button asChild variant="outline" className="mt-8"><Link to="/insights"><ArrowLeft aria-hidden="true" /> All insights</Link></Button>
      </main>
    );
  }

  const minutes = estimatedMinutes(article.sections.map((section) => `${section.heading} ${section.body}`));

  return (
    <main>
      <section className="mx-auto max-w-4xl px-5 py-14 sm:px-8 md:py-20">
        <Button asChild variant="outline" size="sm"><Link to="/insights"><ArrowLeft aria-hidden="true" /> All insights</Link></Button>
        <p className="eyebrow mt-9">{article.category}</p>
        <h1 className="mt-5 font-display text-5xl leading-[0.98] sm:text-6xl">{article.title}</h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-muted-foreground">{article.excerpt}</p>
        <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
          <span>Editorial preview · not yet published</span>
          <span className="inline-flex items-center gap-2"><Clock3 aria-hidden="true" size={14} />{minutes} min read</span>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="image-frame aspect-[1.9]">
          <img src={article.image} alt={article.imageAlt} width={1408} height={1056} />
        </div>
        <p className="mt-3 text-xs text-muted-foreground">Illustrative image · this preview is not published company research.</p>
      </section>

      <article className="mx-auto max-w-3xl px-5 py-12 sm:px-8 md:py-16">
        <div className="border-l-2 border-brand-gold pl-4 text-sm leading-6 text-muted-foreground">
          Editorial preview only. No publication date or current market data has been supplied.
        </div>
        <div className="mt-10 space-y-10">
          {article.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display text-3xl sm:text-4xl">{section.heading}</h2>
              <p className="mt-4 text-base leading-8 text-muted-foreground">{section.body}</p>
            </section>
          ))}
        </div>
        <Button asChild variant="outline" className="mt-12"><Link to="/insights"><ArrowLeft aria-hidden="true" /> Back to insights</Link></Button>
      </article>
      <ConsultationCTA />
    </main>
  );
}

export function ContactPage() {
  return (
    <main>
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24">
        <PageHeading
          eyebrow="Contact Crestview & Co. Realty"
          title="Let’s start a conversation."
          description="Tell us what you’re considering and we’ll help you identify a clear next step."
        />
      </section>

      <section id="inquiry" className="bg-card scroll-mt-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 sm:px-8 md:grid-cols-[1fr_0.72fr] md:gap-16 md:py-20">
          <div>
            <p className="eyebrow">General enquiries</p>
            <h2 className="mt-4 font-display text-4xl">A note to our team.</h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">Complete the form to prepare an email addressed to {siteContact.generalEmail}. Your message is not sent until you open and send it in your email app.</p>
            <div className="mt-8"><ContactForm /></div>
          </div>
          <aside className="border-t border-brand-line pt-7 md:border-l md:border-t-0 md:pl-10 md:pt-0">
            <p className="eyebrow">Visit or call</p>
            <address className="mt-5 space-y-5 not-italic">
              <p className="flex items-start gap-3 text-sm leading-6"><MapPin aria-hidden="true" className="mt-1 size-4 shrink-0 text-brand-gold" />{siteContact.address}</p>
              <a href={siteContact.phoneLink} className="flex items-center gap-3 text-sm hover:text-brand-gold"><Phone aria-hidden="true" className="size-4 text-brand-gold" />{siteContact.phone}</a>
              <a href={`mailto:${siteContact.generalEmail}`} className="block text-sm hover:text-brand-gold">{siteContact.generalEmail}</a>
              <a href={`mailto:${siteContact.advisoryEmail}`} className="block text-sm hover:text-brand-gold">{siteContact.advisoryEmail}</a>
            </address>
            <h3 className="mt-9 text-xs font-bold uppercase text-foreground">Office hours</h3>
            <ul className="mt-4 space-y-2 text-sm leading-6 text-muted-foreground">
              {siteContact.hours.map((hours) => <li key={hours}>{hours}</li>)}
            </ul>
            <h3 className="mt-9 text-xs font-bold uppercase text-foreground">Social</h3>
            <div className="mt-4 flex flex-wrap gap-4 text-sm text-muted-foreground">
              <a href="https://www.instagram.com/CrestviewRealty/" target="_blank" rel="noreferrer" className="hover:text-brand-gold">Instagram · @CrestviewRealty <ArrowUpRight aria-hidden="true" className="inline size-3" /></a>
              <a href="https://www.linkedin.com/company/CrestviewRealty/" target="_blank" rel="noreferrer" className="hover:text-brand-gold">LinkedIn · @CrestviewRealty <ArrowUpRight aria-hidden="true" className="inline size-3" /></a>
              <a href="https://x.com/CrestviewRealty" target="_blank" rel="noreferrer" className="hover:text-brand-gold">X · @CrestviewRealty <ArrowUpRight aria-hidden="true" className="inline size-3" /></a>
            </div>
          </aside>
        </div>
      </section>

      <section id="booking" className="scroll-mt-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[0.72fr_1fr] md:gap-16 md:py-20">
          <div>
            <p className="eyebrow">Private consultation</p>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl">A time that works for you.</h2>
            <p className="mt-4 max-w-md text-sm leading-7 text-muted-foreground">Share a preferred date and time, and prepare a request for our advisory team. Your appointment is not confirmed until the team replies.</p>
            <p className="mt-5 text-sm text-muted-foreground">For a property valuation, include the relevant address in your message to the advisory team.</p>
          </div>
          <div><ConsultationForm /></div>
        </div>
      </section>
    </main>
  );
}

export function LegalPage({ kind }: { kind: "privacy" | "terms" }) {
  const isPrivacy = kind === "privacy";
  const heading = isPrivacy ? "Privacy Policy" : "Terms and Conditions";
  const eyebrow = isPrivacy ? "Your information" : "Using this website";

  return (
    <main>
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24">
        <PageHeading
          eyebrow={eyebrow}
          title={heading}
          description={isPrivacy ? "A clear explanation of how the current website handles the information you enter." : "Important context about the illustrative material and information shown on this website."}
        />
      </section>
      <section className="bg-card">
        <div className="mx-auto max-w-3xl space-y-10 px-5 py-12 sm:px-8 md:py-16">
          {isPrivacy ? (
            <>
              <article><h2 className="font-display text-3xl">Messages and forms</h2><p className="mt-4 text-base leading-8 text-muted-foreground">The contact and consultation forms on this site prepare an email draft in your email app. This website does not send, receive or store the information you enter. Nothing is transmitted by the form until you choose to open the draft and send it from your email app.</p></article>
              <article><h2 className="font-display text-3xl">Contacting the company</h2><p className="mt-4 text-base leading-8 text-muted-foreground">If you send an email or call Crestview &amp; Co. Realty, the information you provide will be handled through that service. Ask the company directly about how it manages and retains enquiries.</p></article>
              <article><h2 className="font-display text-3xl">Website changes</h2><p className="mt-4 text-base leading-8 text-muted-foreground">This notice describes the current front-end implementation. If a form delivery service, analytics tool or other information-processing feature is later added, this notice should be reviewed and updated before that feature is used.</p></article>
            </>
          ) : (
            <>
              <article><h2 className="font-display text-3xl">Property and project material</h2><p className="mt-4 text-base leading-8 text-muted-foreground">Property cards are illustrative references created from the supplied development brief. They are not offers, individual listings or statements of availability. Prices and unit-level details have not been supplied. Project imagery is illustrative and is not documentary photography of the developments.</p></article>
              <article><h2 className="font-display text-3xl">Information and decisions</h2><p className="mt-4 text-base leading-8 text-muted-foreground">Information is provided for general reference and should be independently confirmed before a property or investment decision. Nothing on this site constitutes legal, financial, tax or investment advice, or a confirmed appointment or offer.</p></article>
              <article><h2 className="font-display text-3xl">Review before publication</h2><p className="mt-4 text-base leading-8 text-muted-foreground">This general website notice is not legal advice. Have the final terms reviewed for the business and the jurisdictions where it operates before relying on them as a formal legal agreement.</p></article>
            </>
          )}
          <Button asChild variant="outline"><Link to="/contact"><ArrowLeft aria-hidden="true" /> Contact</Link></Button>
        </div>
      </section>
    </main>
  );
}