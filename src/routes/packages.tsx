import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, ArrowRight, Flower2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StudioShell, PageIntro, ContactBand } from "@/components/studio/shell";
import { packages, money } from "@/lib/studio-data";
import { studioHead } from "@/lib/studio-head";
export const Route = createFileRoute("/packages")({
  head: () =>
    studioHead(
      "Bridal Packages",
      "Compare three sample bridal packages. All prices are demonstration prices, not real quotations or booking offers.",
    ),
  component: Packages,
});
function Packages() {
  return (
    <StudioShell>
      <PageIntro
        eyebrow="YOUR BRIDAL CHAPTER"
        title="Beautifully brought together."
        description="Thoughtfully imagined packages, from the essential finishing touches to your complete celebration."
      />
      <section className="section">
        <div className="container-studio">
          <p className="mb-9 text-center text-xs text-muted-foreground">
            Sample packages · Demonstration prices only · Not actual business quotations
          </p>
          <div className="grid items-stretch gap-7 md:grid-cols-3">
            {packages.map((p) => (
              <article
                key={p.name}
                className={`relative flex flex-col rounded-md border p-8 ${p.featured ? "border-primary bg-secondary" : "bg-card"}`}
              >
                {p.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-sm bg-primary px-4 py-1 text-[10px] text-primary-foreground">
                    THE SIGNATURE EDIT · DEMO
                  </div>
                )}
                <Flower2 size={32} strokeWidth={1} className="mb-5 text-gold" />
                <h3>{p.name}</h3>
                <p className="mt-3 text-xs text-muted-foreground">{p.subtitle}</p>
                <div className="mt-6 font-display text-4xl text-primary">{money(p.price)}</div>
                <div className="demo-label mt-1">Demo package price</div>
                <ul className="my-7 flex-1 space-y-4 border-t pt-6">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-xs">
                      <Check size={14} className="shrink-0 text-gold" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button asChild variant={p.featured ? "studio" : "editorial"}>
                  <Link to="/contact">
                    Enquire About Package <ArrowRight />
                  </Link>
                </Button>
              </article>
            ))}
          </div>
          <p className="mt-8 text-center text-xs text-muted-foreground">
            No payments or actual appointments are available on this demonstration website.
          </p>
        </div>
      </section>
      <ContactBand />
    </StudioShell>
  );
}
