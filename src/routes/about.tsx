import { createFileRoute } from "@tanstack/react-router";
import { StudioShell, PageIntro, ContactBand } from "@/components/studio/shell";
import { media } from "@/lib/studio-media";
import { studioHead } from "@/lib/studio-head";
import { Flower2, Heart, Sparkles } from "lucide-react";
export const Route = createFileRoute("/about")({
  head: () =>
    studioHead(
      "Our Studio Story",
      "Discover The Blush Bridal Studio in Phool Bagh, Baba Nagar, Hyderabad and our approach to bridal makeup, mehendi and personal beauty care.",
      media.studio,
    ),
  component: About,
});
function About() {
  return (
    <StudioShell>
      <PageIntro
        eyebrow="THE HEART OF THE BLUSH"
        title="Beauty with a personal touch."
        description="A love for artistry. A respect for tradition. A belief that your beauty should always feel like you."
      />
      <section className="section">
        <div className="container-studio grid items-center gap-12 md:grid-cols-2">
          <img
            src={media.studio}
            alt="Illustrative studio interior with arched mirrors and blush chairs"
            className="aspect-[4/3] w-full rounded-md object-cover"
          />
          <div>
            <div className="eyebrow">THE BLUSH · BABA NAGAR</div>
            <h2 className="mt-3">
              A space for your
              <br />
              beautiful moments.
            </h2>
            <p className="mt-5 text-muted-foreground">
              The Blush Bridal Studio is based in Phool Bagh, Baba Nagar, Hyderabad. Contact us
              for bridal makeup, mehendi and beauty service enquiries for your next occasion.
            </p>
            <p className="mt-4 text-muted-foreground">
              From mehendi patterns to hairstyles and draping, every detail contributes to your
              finished look. Share your outfit, traditions and preferences when you enquire.
            </p>
            <p className="demo-label mt-5">
              Photographs are illustrative inspiration, not images of our premises or actual clients.
            </p>
          </div>
        </div>
      </section>
      <section className="section bg-muted">
        <div className="container-studio">
          <div className="text-center">
            <div className="eyebrow">OUR PHILOSOPHY</div>
            <h2 className="mt-3">Thoughtful in every detail.</h2>
          </div>
          <div className="mt-10 grid gap-10 md:grid-cols-3">
            {[
              {
                icon: Heart,
                title: "You, at the heart",
                text: "Our mission is to celebrate individuality with looks that complement your features, traditions and personal style.",
              },
              {
                icon: Flower2,
                title: "Tradition, beautifully",
                text: "We draw inspiration from the richness of Indian celebrations, blending classic artistry with a contemporary sensibility.",
              },
              {
                icon: Sparkles,
                title: "Care, without compromise",
                text: "Our approach starts with listening, continues with thoughtful preparation and ends with a beautiful, considered finish.",
              },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} className="text-center">
                <Icon className="mx-auto text-gold" size={30} strokeWidth={1} />
                <h3 className="mt-5">{title}</h3>
                <p className="mt-3 text-xs text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container-studio grid items-center gap-12 md:grid-cols-2">
          <div>
            <div className="eyebrow">YOUR BEAUTY, OUR ART.</div>
            <h2 className="mt-3">
              Not a different you.
              <br />A radiant you.
            </h2>
            <p className="mt-5 text-muted-foreground">
              Whether it is a bridal celebration, a family occasion or a little time for yourself,
              tell us what you have in mind. We can discuss the services and finishing touches for your occasion.
            </p>
          </div>
          <img
            src={media.bride}
            alt="Rose-toned bridal beauty with elegant traditional jewellery"
            loading="lazy"
            className="h-[420px] w-full rounded-md object-cover object-top"
          />
        </div>
      </section>
      <ContactBand />
    </StudioShell>
  );
}
