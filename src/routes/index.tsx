import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles, Heart, Flower2, Gem, Star, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StudioShell, SectionHeading, ContactBand } from "@/components/studio/shell";
import { media } from "@/lib/studio-media";
import { featured, gallery } from "@/lib/studio-data";
import { studioHead } from "@/lib/studio-head";
export const Route = createFileRoute("/")({
  head: () =>
    studioHead(
      "Your Beauty, Our Art.",
      "The Blush Bridal Studio in Hyderabad offers bridal makeup, mehendi and beauty enquiries. Explore illustrative looks and clearly labelled demo prices.",
      media.hero,
    ),
  component: Index,
});
function Index() {
  return (
    <StudioShell>
      <section className="hero">
        <img
          className="hero-image"
          src={media.hero}
          alt="Indian bride in an ivory lehenga with elegant makeup and traditional jewellery"
          fetchPriority="high"
        />
        <div className="container-studio hero-content">
          <div className="eyebrow mb-6">BRIDAL BEAUTY · MEHENDI · SALON</div>
          <h1>
            The Blush
            <br />
            Bridal <em>Studio</em>
          </h1>
          <div className="hero-tagline">Your Beauty, Our Art.</div>
          <p className="hero-description">
            Bridal makeup, mehendi and beauty care in Hyderabad. Tell us about your celebration,
            your traditions and the look you love.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild variant="studio">
              <Link to="/services">
                Explore Services <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="editorial">
              <Link to="/contact">
                Enquire with Us <ArrowRight />
              </Link>
            </Button>
          </div>
          <div className="hero-note">
            <Flower2 size={14} className="text-gold" /> Phool Bagh · Baba Nagar · Hyderabad
          </div>
        </div>
      </section>
      <section className="feature-strip">
        <div className="container-studio grid grid-cols-2 gap-5 py-5 md:grid-cols-4">
          {[
            { icon: Sparkles, text: "Personalised beauty" },
            { icon: Gem, text: "Premium artistry" },
            { icon: Flower2, text: "Rooted in tradition" },
            { icon: Heart, text: "Made with care" },
          ].map(({ icon: Icon, text }) => (
            <div
              key={text}
              className="flex items-center justify-center gap-3 text-[11px] text-muted-foreground"
            >
              <Icon size={18} strokeWidth={1.3} className="text-gold" />
              {text}
            </div>
          ))}
        </div>
      </section>
      <section className="section">
        <div className="container-studio">
          <SectionHeading
            eyebrow="THE ART OF FEELING BEAUTIFUL"
            title="Bridal, mehendi & beauty care."
            description="Explore services for your wedding celebrations, family occasions and everyday beauty routine."
          />
          <div className="grid gap-9 md:grid-cols-3">
            {featured.map((s) => (
              <article className="service-card" key={s.title}>
                <Link to="/services" className="image-frame block">
                  <img className="service-photo" src={s.image} alt={s.alt} loading="lazy" />
                </Link>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
                <Link to="/services" className="detail-link">
                  Discover more <ArrowRight size={13} />
                </Link>
              </article>
            ))}
          </div>
          <div className="mt-9 text-center">
            <Button asChild variant="editorial">
              <Link to="/services">
                View All Services <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>
      <section className="section bg-muted">
        <div className="container-studio grid items-center gap-12 md:grid-cols-2">
          <div className="image-frame">
            <img
              src={media.studio}
              alt="Illustrative studio interior with blush makeup chairs and gold arched mirrors"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <div>
            <div className="eyebrow">MORE THAN MAKEUP</div>
            <h2 className="mt-3">
              Your moment.
              <br />
              Our wholehearted care.
            </h2>
            <p className="mt-5 text-sm text-muted-foreground">
              Your occasion starts with a conversation. Share your outfit, jewellery and preferred
              finish so we can discuss a look that feels right for you.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-5">
              {[
                "A look that’s truly you",
                "An eye for every detail",
                "A calm, caring experience",
                "Tradition with a fresh touch",
              ].map((t) => (
                <div key={t} className="flex items-start gap-2 text-xs">
                  <Sparkles size={15} className="shrink-0 text-gold" />
                  {t}
                </div>
              ))}
            </div>
            <Button asChild variant="link" className="mt-5 px-0">
              <Link to="/about">
                Our studio story <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container-studio">
          <SectionHeading
            eyebrow="THE BLUSH EDIT"
            title="Beauty, in the details."
            description="Explore bridal makeup, mehendi and hairstyles. These illustrative looks are inspiration, not actual client photographs."
          />
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {gallery.slice(0, 4).map((g) => (
              <Link to="/gallery" key={g.id} className="image-frame">
                <img src={g.image} alt={g.title} className="gallery-photo" loading="lazy" />
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Button asChild variant="editorial">
              <Link to="/gallery">
                Explore the Gallery <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>
      <section className="section bg-secondary">
        <div className="container-studio">
          <SectionHeading
            eyebrow="SAMPLE TESTIMONIALS"
            title="Notes on the bridal experience."
            description="Illustrative testimonials only — these are fictional examples, not genuine customer reviews."
          />
          <div className="grid gap-7 md:grid-cols-3">
            {[
              {
                name: "Ananya",
                quote:
                  "The look I had always imagined — soft, elegant and still so beautifully me.",
                occasion: "Sample bridal testimonial",
              },
              {
                name: "Meera",
                quote:
                  "Every tiny detail felt thoughtful, from the intricate mehendi to the final finishing touches.",
                occasion: "Sample mehendi testimonial",
              },
              {
                name: "Riya",
                quote:
                  "A calm little escape and a look that made the whole celebration feel even more special.",
                occasion: "Sample beauty testimonial",
              },
            ].map((t) => (
              <article
                key={t.name}
                className="rounded-md border border-border bg-background p-7 text-center"
              >
                <Quote size={24} strokeWidth={1} className="mx-auto text-gold" />
                <div
                  className="my-4 flex justify-center gap-1 text-gold"
                  aria-label="Sample five-star rating"
                >
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star key={n} size={11} fill="currentColor" />
                  ))}
                </div>
                <p className="font-display text-xl italic">“{t.quote}”</p>
                <div className="mt-5 text-xs">{t.name} · Fictional</div>
                <div className="demo-label mt-1">{t.occasion}</div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <ContactBand />
    </StudioShell>
  );
}
