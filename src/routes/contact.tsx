import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import {
  Download,
  Phone,
  Mail,
  MapPin,
  Instagram,
  MessageCircle,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { StudioShell, PageIntro } from "@/components/studio/shell";
import { enquirySchema, enquiryText, serviceChoices, placeholderWhatsAppUrl } from "@/lib/enquiry";
import { studioHead } from "@/lib/studio-head";
export const Route = createFileRoute("/contact")({
  head: () =>
    studioHead(
      "Contact & Enquiries",
      "Prepare a demonstration bridal or beauty enquiry. Contact details are placeholders; no enquiry is sent and no real appointment is booked.",
    ),
  component: Contact,
});
function Contact() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState("");
  const [success, setSuccess] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("");
    setSuccess(false);
    const form = new FormData(event.currentTarget);
    const input = {
      name: form.get("name"),
      phone: form.get("phone"),
      service: form.get("service"),
      message: form.get("message"),
    };
    const parsed = enquirySchema.safeParse(input);
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const field = String(issue.path[0]);
        if (!next[field]) next[field] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    try {
      const blob = new Blob([enquiryText(parsed.data)], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "blush-demo-enquiry.txt";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 10000);
      setSuccess(true);
      setStatus(
        "Your demo enquiry file is ready and its download has started. It has not been sent, and no appointment is booked.",
      );
    } catch {
      setStatus("The enquiry file could not be prepared. Please try again.");
    }
  }
  return (
    <StudioShell>
      <PageIntro
        eyebrow="LET’S CREATE SOMETHING BEAUTIFUL"
        title="Your beautiful journey starts here."
        description="Tell us about the look you have in mind. This is a portfolio demonstration, not a live booking service."
      />
      <section className="section">
        <div className="container-studio grid gap-12 md:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 className="text-3xl">Make a demo enquiry.</h2>
            <p className="mb-7 mt-3 text-xs text-muted-foreground">
              Your details stay in your browser. Completing this form prepares a text file for you
              to download; nothing is sent or stored.
            </p>
            <form noValidate onSubmit={submit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="field-label">
                    Your name *
                  </label>
                  <input
                    id="name"
                    name="name"
                    className="field"
                    required
                    maxLength={100}
                    autoComplete="name"
                    placeholder="Your full name"
                    aria-invalid={!!errors["name"]}
                    aria-describedby={errors["name"] ? "name-error" : undefined}
                  />
                  {errors["name"] && (
                    <p id="name-error" className="form-error">
                      {errors["name"]}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="phone" className="field-label">
                    Phone number *
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    className="field"
                    type="tel"
                    inputMode="tel"
                    required
                    maxLength={16}
                    autoComplete="tel"
                    placeholder="10-digit mobile number"
                    aria-invalid={!!errors["phone"]}
                    aria-describedby={errors["phone"] ? "phone-error" : undefined}
                  />
                  {errors["phone"] && (
                    <p id="phone-error" className="form-error">
                      {errors["phone"]}
                    </p>
                  )}
                </div>
              </div>
              <div>
                <label htmlFor="service" className="field-label">
                  Service you’re interested in *
                </label>
                <select
                  id="service"
                  name="service"
                  className="field"
                  required
                  defaultValue=""
                  aria-invalid={!!errors["service"]}
                  aria-describedby={errors["service"] ? "service-error" : undefined}
                >
                  <option value="" disabled>
                    Select a service
                  </option>
                  {serviceChoices.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
                {errors["service"] && (
                  <p id="service-error" className="form-error">
                    {errors["service"]}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="message" className="field-label">
                  A little about your occasion *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  className="field resize-y"
                  required
                  minLength={10}
                  maxLength={1000}
                  placeholder="Share your occasion, the look you love, and anything else you’d like us to know…"
                  aria-invalid={!!errors["message"]}
                  aria-describedby={errors["message"] ? "message-error" : undefined}
                />
                {errors["message"] && (
                  <p id="message-error" className="form-error">
                    {errors["message"]}
                  </p>
                )}
              </div>
              <Button variant="studio" type="submit">
                <Download /> Prepare Demo Enquiry
              </Button>
              {status && (
                <div
                  role="status"
                  className={`flex items-start gap-3 rounded-md border p-4 text-xs ${success ? "bg-secondary text-primary" : "text-destructive"}`}
                >
                  {success && <CheckCircle2 size={19} className="shrink-0" />}
                  {status}
                </div>
              )}
              <p className="demo-label">
                * Required fields · No actual booking, payment or database storage
              </p>
            </form>
          </div>
          <aside className="md:border-l md:pl-10">
            <div className="eyebrow">STUDIO DETAILS</div>
            <h2 className="mt-3 text-3xl">A little closer to The Blush.</h2>
            <p className="mb-7 mt-3 text-xs text-muted-foreground">
              All contact details below are clearly marked placeholders, not real business
              information.
            </p>
            <div className="space-y-6">
              {[
                {
                  Icon: Phone,
                  label: "Phone · Placeholder",
                  text: "+91 00000 00000 — not a working number",
                },
                {
                  Icon: Mail,
                  label: "Email · Placeholder",
                  text: "hello@theblush.example — not a working email",
                },
                {
                  Icon: MapPin,
                  label: "Address · Placeholder",
                  text: "Studio address, city, India — not provided",
                },
                {
                  Icon: Instagram,
                  label: "Instagram · Placeholder",
                  text: "No studio account connected",
                },
              ].map(({ Icon, label, text }) => (
                <div key={label} className="flex gap-4">
                  <Icon size={19} strokeWidth={1.5} className="mt-1 shrink-0 text-gold" />
                  <div>
                    <h3 className="font-sans text-xs font-medium">{label}</h3>
                    <p className="mt-1 text-xs text-muted-foreground">{text}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 border-t pt-6">
              <Button asChild variant="editorial" className="w-full">
                <a href={placeholderWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
                  <MessageCircle /> WhatsApp Enquiry <ArrowUpRight />
                </a>
              </Button>
              <p className="demo-label mt-3">
                Opens WhatsApp with placeholder +91 00000 00000. This number is not connected to a
                business and cannot receive enquiries.
              </p>
            </div>
            <div className="mt-7 flex min-h-44 flex-col items-center justify-center border border-dashed bg-muted p-6 text-center">
              <MapPin size={26} strokeWidth={1} className="text-gold" />
              <h3 className="mt-3 text-xl">Google Maps · Placeholder</h3>
              <p className="mt-2 text-xs text-muted-foreground">
                No real studio location has been provided.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </StudioShell>
  );
}
