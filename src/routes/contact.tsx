
import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import {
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
import { enquirySchema, serviceChoices } from "@/lib/enquiry";
import { supabase } from "@/integrations/supabase/client";
import { studioContact, whatsAppUrl, mapsUrl } from "@/lib/studio-contact";
import { studioHead } from "@/lib/studio-head";

export const Route = createFileRoute("/contact")({
  head: () =>
    studioHead(
      "Contact & Enquiries",
      "Contact The Blush Bridal Studio in Phool Bagh, Baba Nagar, Hyderabad by phone, WhatsApp, email or Instagram. Submit general enquiries and booking requests online.",
    ),
  component: Contact,
});

function Contact() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState("");
  const [success, setSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [enquiryType, setEnquiryType] = useState<"general" | "booking">("general");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setStatus("");
    setSuccess(false);
    setErrors({});

    const formElement = event.currentTarget;
    const form = new FormData(formElement);

    const input = {
      name: form.get("name"),
      phone: form.get("phone"),
      service: form.get("service"),
      enquiry_type: form.get("enquiry_type"),
      event_date: form.get("event_date") || undefined,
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

    setIsSubmitting(true);

    try {
      const { error } = await supabase.from("enquiries").insert({
        name: parsed.data.name,
        phone: parsed.data.phone,
        service: parsed.data.service,
        enquiry_type: parsed.data.enquiry_type,
        event_date:
          parsed.data.enquiry_type === "booking"
            ? parsed.data.event_date ?? null
            : null,
        message: parsed.data.message,
      });

      if (error) {
        throw error;
      }

      formElement.reset();
      setEnquiryType("general");
      setErrors({});
      setSuccess(true);

      setStatus(
        parsed.data.enquiry_type === "booking"
          ? "Your booking request has been submitted successfully. It is waiting for studio confirmation. Your appointment is not confirmed yet."
          : "Your enquiry has been submitted successfully. The studio will contact you soon.",
      );
    } catch {
      setSuccess(false);
      setStatus(
        "We couldn't submit your request. Please try again or contact the studio directly through WhatsApp or phone.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <StudioShell>
      <PageIntro
        eyebrow="VISIT · CALL · ENQUIRE"
        title="Let’s talk about your occasion."
        description="Contact our Hyderabad studio for bridal makeup, mehendi and beauty enquiries. Share your date and the look you have in mind."
      />

      <section className="section">
        <div className="container-studio grid gap-12 md:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 className="text-3xl">Send your enquiry.</h2>

            <p className="mb-7 mt-3 text-xs text-muted-foreground">
              Fill in the details below. Your enquiry will be submitted to the
              studio for review. Booking requests are not confirmed until the
              studio contacts you.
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
                <label htmlFor="enquiry_type" className="field-label">
                  What would you like to do? *
                </label>
                <select
                  id="enquiry_type"
                  name="enquiry_type"
                  className="field"
                  required
                  value={enquiryType}
                  onChange={(event) =>
                    setEnquiryType(event.target.value as "general" | "booking")
                  }
                  aria-invalid={!!errors["enquiry_type"]}
                  aria-describedby={
                    errors["enquiry_type"] ? "enquiry-type-error" : undefined
                  }
                >
                  <option value="general">General Enquiry</option>
                  <option value="booking">Booking Request</option>
                </select>
                {errors["enquiry_type"] && (
                  <p id="enquiry-type-error" className="form-error">
                    {errors["enquiry_type"]}
                  </p>
                )}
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
                  {serviceChoices.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
                {errors["service"] && (
                  <p id="service-error" className="form-error">
                    {errors["service"]}
                  </p>
                )}
              </div>

              {enquiryType === "booking" && (
                <div>
                  <label htmlFor="event_date" className="field-label">
                    Event date *
                  </label>
                  <input
                    id="event_date"
                    name="event_date"
                    type="date"
                    className="field"
                    required
                    min={new Date().toLocaleDateString("en-CA")}
                    aria-invalid={!!errors["event_date"]}
                    aria-describedby={
                      errors["event_date"] ? "event-date-error" : undefined
                    }
                  />
                  {errors["event_date"] && (
                    <p id="event-date-error" className="form-error">
                      {errors["event_date"]}
                    </p>
                  )}
                </div>
              )}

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

              <Button variant="studio" type="submit" disabled={isSubmitting}>
                {isSubmitting
                  ? "Submitting..."
                  : enquiryType === "booking"
                    ? "Submit Booking Request"
                    : "Send Enquiry"}
              </Button>

              {status && (
                <div
                  role="status"
                  className={`flex items-start gap-3 rounded-md border p-4 text-xs ${
                    success
                      ? "bg-secondary text-primary"
                      : "text-destructive"
                  }`}
                >
                  {success && <CheckCircle2 size={19} className="shrink-0" />}
                  {status}
                </div>
              )}

              <p className="demo-label">
                * Required fields · Booking requests are not confirmed until
                the studio confirms them.
              </p>
            </form>
          </div>

          <aside className="md:border-l md:pl-10">
            <div className="eyebrow">STUDIO DETAILS</div>
            <h2 className="mt-3 text-3xl">The Blush, Hyderabad.</h2>

            <p className="mb-7 mt-3 text-xs text-muted-foreground">
              Discuss your occasion with us, or get directions to Phool Bagh,
              Baba Nagar.
            </p>

            <div className="space-y-6">
              {[
                {
                  Icon: Phone,
                  label: "Phone",
                  text: studioContact.phone,
                  href: studioContact.phoneUrl,
                  external: false,
                },
                {
                  Icon: Mail,
                  label: "Email",
                  text: studioContact.email,
                  href: studioContact.emailUrl,
                  external: false,
                },
                {
                  Icon: MapPin,
                  label: "Address",
                  text: studioContact.address,
                  href: mapsUrl,
                  external: true,
                },
                {
                  Icon: Instagram,
                  label: "Instagram",
                  text: studioContact.instagram,
                  href: studioContact.instagramUrl,
                  external: true,
                },
              ].map(({ Icon, label, text, href, external }) => (
                <div key={label} className="flex gap-4">
                  <Icon
                    size={19}
                    strokeWidth={1.5}
                    className="mt-1 shrink-0 text-gold"
                  />
                  <div>
                    <h3 className="font-sans text-xs font-medium">{label}</h3>
                    <a
                      href={href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      className="contact-link mt-1 inline-block text-xs text-muted-foreground"
                    >
                      {text}
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 border-t pt-6">
              <Button asChild variant="editorial" className="w-full">
                <a href={whatsAppUrl()} target="_blank" rel="noopener noreferrer">
                  <MessageCircle /> WhatsApp Enquiry <ArrowUpRight />
                </a>
              </Button>
              <p className="demo-label mt-3">
                Opens WhatsApp with a prepared message. You choose when to send
                it.
              </p>
            </div>

            <div className="mt-7 border-t pt-6">
              <MapPin size={26} strokeWidth={1} className="text-gold" />
              <h3 className="mt-3 text-xl">Find us in Baba Nagar.</h3>
              <p className="mt-2 text-xs text-muted-foreground">
                {studioContact.address}
              </p>
              <Button asChild variant="link" className="mt-3 px-0">
                <a href={mapsUrl} target="_blank" rel="noopener noreferrer">
                  Open in Google Maps <ArrowUpRight />
                </a>
              </Button>
            </div>
          </aside>
        </div>
      </section>
    </StudioShell>
  );
}
