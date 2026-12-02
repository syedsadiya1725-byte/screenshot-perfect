import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Expand } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { StudioShell, PageIntro, ContactBand } from "@/components/studio/shell";
import { gallery } from "@/lib/studio-data";
import { studioHead } from "@/lib/studio-head";
export const Route = createFileRoute("/gallery")({
  head: () =>
    studioHead(
      "The Blush Gallery",
      "Explore bridal makeup, mehendi, hairstyle and studio inspiration in a filtered demonstration photo gallery.",
    ),
  component: Gallery,
});
function Gallery() {
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState<(typeof gallery)[number] | null>(null);
  return (
    <StudioShell>
      <PageIntro
        eyebrow="THE BLUSH EDIT"
        title="A world of beautiful details."
        description="Bridal-inspired beauty, captured with care. A curated collection of demonstration imagery, not real client work."
      />
      <section className="section">
        <div className="container-studio">
          <div
            className="mb-9 flex flex-wrap justify-center gap-2"
            role="group"
            aria-label="Filter gallery"
          >
            {["All", "Bridal Makeup", "Mehendi", "Hairstyles", "Beauty Looks", "Studio"].map(
              (c) => (
                <Button
                  key={c}
                  variant={category === c ? "studio" : "editorial"}
                  aria-pressed={category === c}
                  onClick={() => setCategory(c)}
                >
                  {c}
                </Button>
              ),
            )}
          </div>
          <div className="grid grid-cols-2 gap-5 md:grid-cols-3">
            {gallery
              .filter((g) => category === "All" || g.category === category)
              .map((g) => (
                <article key={g.id}>
                  <Button
                    variant="ghost"
                    className="group image-frame relative h-auto w-full p-0"
                    aria-label={`View ${g.title}`}
                    onClick={() => setSelected(g)}
                  >
                    <img src={g.image} alt={g.title} className="gallery-photo" loading="lazy" />
                    <span className="absolute bottom-3 right-3 rounded-sm bg-background/90 p-2 text-primary">
                      <Expand size={16} />
                    </span>
                  </Button>
                  <h3 className="mt-4 text-xl">{g.title}</h3>
                  <p className="demo-label mt-1">{g.category} · Demo image</p>
                </article>
              ))}
          </div>
          <p className="mt-9 text-center text-xs text-muted-foreground">
            Beauty looks are editorial inspiration, not before-and-after treatment results.
          </p>
        </div>
      </section>
      <Dialog
        open={selected !== null}
        onOpenChange={(o) => {
          if (!o) setSelected(null);
        }}
      >
        <DialogContent className="max-h-[92vh] max-w-2xl overflow-auto">
          <DialogTitle>{selected?.title}</DialogTitle>
          <DialogDescription>
            {selected?.category} · Illustrative demonstration image, not real client work.
          </DialogDescription>
          {selected && (
            <img
              src={selected.image}
              alt={selected.title}
              className="max-h-[68vh] w-full object-contain"
            />
          )}
        </DialogContent>
      </Dialog>
      <ContactBand />
    </StudioShell>
  );
}
