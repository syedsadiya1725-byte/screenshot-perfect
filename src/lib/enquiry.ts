import { z } from "zod";
export const serviceChoices = [
  "Bridal Makeup",
  "Mehendi Services",
  "Salon Services",
  "Basic Bridal Package",
  "Premium Bridal Package",
  "Complete Bridal Package",
  "Other",
] as const;
export const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter at least 2 characters.")
    .max(100, "Use 100 characters or fewer."),
  phone: z
    .string()
    .trim()
    .regex(
      /^(?:\+91[ -]?)?[6-9]\d{9}$/,
      "Enter a valid 10-digit Indian mobile number, optionally with +91.",
    ),
  service: z.enum(serviceChoices, { error: "Please select a service." }),
  message: z
    .string()
    .trim()
    .min(10, "Please include at least 10 characters.")
    .max(1000, "Use 1,000 characters or fewer."),
});
export function enquiryText(input: unknown) {
  const data = enquirySchema.parse(input);
  return `THE BLUSH BRIDAL STUDIO — DEMO ENQUIRY\n\nName: ${data.name}\nPhone: ${data.phone}\nService: ${data.service}\nMessage: ${data.message}\n\nDownload-only demo form. This enquiry has not been sent. No appointment is booked.`;
}
