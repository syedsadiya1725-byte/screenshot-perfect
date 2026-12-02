import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StudioShell, PageIntro, ContactBand } from "@/components/studio/shell";
import { services, categories, money } from "@/lib/studio-data";
import { studioHead } from "@/lib/studio-head";
export const Route = createFileRoute("/services")({
  head: () =>
    studioHead(
      "Our Services",
      "Explore sample bridal makeup, mehendi and salon services with clearly labelled demonstration starting prices.",
    ),
  component: Services,
});
function Services() {
  const [category, setCategory] = useState("All Services");
  const filtered = services.filter((s) => category === "All Services" || s.category === category);
  return (
    <StudioShell>
      <PageIntro
        eyebrow="THOUGHTFULLY CREATED FOR YOU"
        title="The beauty menu."
        description="Bridal moments, intricate traditions and everyday care. Discover your own kind of beautiful."
      />
      <section className="section">
        <div className="container-studio">
          <div
            className="mb-8 flex flex-wrap justify-center gap-2"
            role="group"
            aria-label="Filter services"
          >
            {["All Services", ...categories].map((c) => (
              <Button
                key={c}
                variant={category === c ? "studio" : "editorial"}
                aria-pressed={category === c}
                onClick={() => setCategory(c)}
              >
                {c}
              </Button>
            ))}
          </div>
          <p className="mb-8 text-center text-xs text-muted-foreground">
            All starting prices below are demo pricing, not actual business quotations.
          </p>
          <div className="grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((s) => (
              <article key={s.name} className="overflow-hidden rounded-md border bg-card">
                <div className="image-frame">
                  <img
                    src={s.image}
                    alt={`${s.category} inspiration for ${s.name}`}
                    loading="lazy"
                    className="h-64 w-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="eyebrow">{s.category}</div>
                  <h3 className="mt-3">{s.name}</h3>
                  <p className="mt-3 min-h-16 text-xs text-muted-foreground">{s.description}</p>
                  <div className="mt-4 flex items-center justify-between gap-2 border-t pt-4">
                    <div>
                      <div className="text-sm text-primary">From {money(s.price)}</div>
                      <div className="demo-label mt-1">Demo starting price</div>
                    </div>
                    <Button asChild variant="ghost" size="icon">
                      <Link
                        to="/contact"
                        aria-label={`Enquire about ${s.name}`}
                        title={`Enquire about ${s.name}`}
                      >
                        <ArrowRight />
                      </Link>
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <ContactBand />
    </StudioShell>
  );
}
