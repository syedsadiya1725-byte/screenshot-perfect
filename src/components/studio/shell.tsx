import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { ArrowRight, Flower2, Menu, X, Heart, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/packages", label: "Packages" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
] as const;
export function Brand() {
  return (
    <Link
      to="/"
      className="flex items-center gap-3 text-primary"
      aria-label="The Blush Bridal Studio home"
    >
      <Flower2 size={30} strokeWidth={1} />
      <span className="text-center">
        <span className="brand-name">THE BLUSH</span>
        <span className="brand-sub">BRIDAL STUDIO</span>
      </span>
    </Link>
  );
}
export function StudioShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <header className="studio-nav relative z-20 bg-background">
        <div className="container-studio flex h-full items-center justify-between gap-6">
          <Brand />
          <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">
            {links.map((l) => (
              <Link key={l.to} to={l.to} activeOptions={{ exact: true }} className="nav-link">
                {l.label}
              </Link>
            ))}
          </nav>
          <Button variant="studio" asChild className="hidden lg:inline-flex">
            <Link to="/contact">
              Book an Appointment <ArrowRight />
            </Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
        {open && (
          <nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            className="absolute top-full w-full border-b bg-background p-5 shadow-sm md:hidden"
          >
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="block border-b py-3 text-sm"
              >
                {l.label}
              </Link>
            ))}
            <Button asChild variant="studio" className="mt-4 w-full">
              <Link to="/contact" onClick={() => setOpen(false)}>
                Book an Appointment <ArrowRight />
              </Link>
            </Button>
          </nav>
        )}
      </header>
      <main>{children}</main>
      <footer className="footer">
        <div className="container-studio">
          <div className="grid gap-9 md:grid-cols-[1.5fr_1fr_1fr]">
            <div>
              <Brand />
              <p className="mt-5 max-w-xs text-xs text-muted-foreground">
                Bridal beauty, thoughtful artistry, and a little everyday luxury.
              </p>
              <p className="mt-3 font-display text-xl italic text-primary">Your Beauty, Our Art.</p>
            </div>
            <div>
              <h3 className="mb-4 text-xl">Explore the studio</h3>
              <div className="grid grid-cols-2 gap-3">
                {links.map((l) => (
                  <Link
                    key={l.to}
                    to={l.to}
                    className="text-xs text-muted-foreground hover:text-primary"
                  >
                    {l.label}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <h3 className="mb-4 text-xl">Let’s create your look</h3>
              <Link to="/contact" className="inline-flex items-center gap-2 text-xs text-primary">
                Make an enquiry <ArrowRight size={14} />
              </Link>
              <p className="mt-4 text-xs text-muted-foreground">
                Location & contact details are placeholders.
              </p>
              <Link
                to="/contact"
                className="mt-3 inline-flex items-center gap-2 text-xs text-muted-foreground"
              >
                <Instagram size={15} /> Instagram · not connected
              </Link>
            </div>
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t pt-5 text-[10px] text-muted-foreground">
            <span>© 2026 The Blush Bridal Studio · Fictional portfolio demonstration</span>
            <span className="flex items-center gap-1">
              Created with care <Heart size={11} />
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
export function PageIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="page-intro">
      <div className="eyebrow">{eyebrow}</div>
      <h1>{title}</h1>
      <div className="flourish" />
      <p>{description}</p>
    </section>
  );
}
export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <div className="eyebrow">{eyebrow}</div>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}
export function ContactBand() {
  return (
    <section className="bg-secondary py-14 text-center">
      <div className="container-studio">
        <div className="eyebrow">YOUR NEXT BEAUTIFUL CHAPTER</div>
        <h2 className="mt-3">Let’s make it unforgettable.</h2>
        <p className="mt-3 text-xs text-muted-foreground">
          A look that feels like you. A moment that stays with you.
        </p>
        <Button asChild variant="studio" className="mt-6">
          <Link to="/contact">
            Book an Appointment <ArrowRight />
          </Link>
        </Button>
        <p className="demo-label mt-3">Demo enquiry only · No actual appointment is booked</p>
      </div>
    </section>
  );
}
