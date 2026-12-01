import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowUp, Instagram, Linkedin, Menu, X } from "lucide-react";

import { primaryNavigation, siteContact } from "@/lib/crestview-content";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header className="site-header">
      <div className="mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-5 px-5 sm:px-8">
        <Link to="/" aria-label="Crestview & Co. Realty home" className="flex shrink-0 items-center gap-3">
          <span className="grid size-10 place-items-center border border-brand-gold font-display text-2xl leading-none text-brand-navy">C</span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-xl font-semibold text-brand-ink">Crestview &amp; Co.</span>
            <span className="mt-1 text-[0.58rem] font-semibold uppercase text-muted-foreground">Realty</span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-5 lg:flex xl:gap-7">
          {primaryNavigation.map((item) => {
            const active = pathname === item.to || (item.to !== "/" && pathname.startsWith(item.to));
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={active ? "page" : undefined}
                className="site-nav-link"
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden shrink-0 lg:block">
          <Button asChild variant="gold" size="sm">
            <Link to="/contact" hash="#booking">Schedule a Private Viewing</Link>
          </Button>
        </div>

        <Button
          className="lg:hidden"
          variant="outline"
          size="icon"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-site-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </Button>
      </div>

      <nav
        id="mobile-site-navigation"
        aria-label="Mobile navigation"
        className={`site-nav-mobile${menuOpen ? " is-open" : ""}`}
        aria-hidden={!menuOpen}
      >
        {primaryNavigation.map((item) => {
          const active = pathname === item.to || (item.to !== "/" && pathname.startsWith(item.to));
          return (
            <Link
              key={item.to}
              to={item.to}
              aria-current={active ? "page" : undefined}
              tabIndex={menuOpen ? 0 : -1}
              className="site-nav-link"
            >
              {item.label}
            </Link>
          );
        })}
        <div className="px-5 py-4">
          <Button asChild variant="gold" className="w-full">
            <Link to="/contact" hash="#booking" tabIndex={menuOpen ? 0 : -1}>
              Schedule a Private Viewing
            </Link>
          </Button>
        </div>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  const socialLinks = [
    { href: "https://www.instagram.com/CrestviewRealty/", label: "Instagram", icon: Instagram },
    { href: "https://www.linkedin.com/company/CrestviewRealty/", label: "LinkedIn", icon: Linkedin },
    { href: "https://x.com/CrestviewRealty", label: "X", icon: null },
  ];

  return (
    <footer className="bg-brand-navy text-brand-paper">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.4fr_1fr_1.2fr] md:gap-10">
        <div>
          <Link to="/" className="inline-flex items-center gap-3" aria-label="Crestview & Co. Realty home">
            <span className="grid size-10 place-items-center border border-brand-gold font-display text-2xl text-brand-paper">C</span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-2xl">Crestview &amp; Co.</span>
              <span className="mt-1 text-[0.6rem] font-semibold uppercase text-brand-paper/65">Realty</span>
            </span>
          </Link>
          <p className="mt-5 max-w-sm font-display text-2xl text-brand-paper/85">Elevating Spaces. Anchoring Futures.</p>
          <div className="mt-6 flex items-center gap-3">
            {socialLinks.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  aria-label={item.label}
                  target="_blank"
                  rel="noreferrer"
                  className="grid size-10 place-items-center border border-brand-paper/25 text-brand-paper transition-colors hover:border-brand-gold hover:text-brand-gold"
                >
                  {Icon ? <Icon aria-hidden="true" size={17} /> : <span className="font-semibold">X</span>}
                </a>
              );
            })}
          </div>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase text-brand-gold">Explore</h2>
          <div className="mt-5 grid grid-cols-2 gap-x-5 gap-y-3">
            {primaryNavigation.map((item) => (
              <Link key={item.to} to={item.to} className="text-sm text-brand-paper/75 transition-colors hover:text-brand-paper">
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase text-brand-gold">A conversation starts here</h2>
          <address className="mt-5 space-y-3 not-italic text-sm leading-6 text-brand-paper/75">
            <a href={siteContact.phoneLink} className="block transition-colors hover:text-brand-paper">{siteContact.phone}</a>
            <a href={`mailto:${siteContact.generalEmail}`} className="block transition-colors hover:text-brand-paper">{siteContact.generalEmail}</a>
            <p>{siteContact.address}</p>
          </address>
        </div>
      </div>

      <div className="border-t border-brand-paper/15">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-5 text-xs text-brand-paper/65 sm:px-8 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Crestview &amp; Co. Realty</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link to="/privacy" className="transition-colors hover:text-brand-paper">Privacy Policy</Link>
            <Link to="/terms" className="transition-colors hover:text-brand-paper">Terms and Conditions</Link>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 px-2 text-brand-paper/75 hover:text-brand-paper"
              aria-label="Back to top"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              Back to top <ArrowUp aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
}