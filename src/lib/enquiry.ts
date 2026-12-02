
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

  service: z.enum(serviceChoices, {
    error: "Please select a service.",
  }),

  enquiry_type: z.enum(["general", "booking"], {
    error: "Please select an enquiry type.",
  }),

  event_date: z.string().optional(),

  message: z
    .string()
    .trim()
    .min(10, "Please include at least 10 characters.")
    .max(1000, "Use 1,000 characters or fewer."),
}).superRefine((data, ctx) => {
  if (data.enquiry_type === "booking" && !data.event_date) {
    ctx.addIssue({
      code: "custom",
      path: ["event_date"],
      message: "Please select your event date.",
    });
  }

  if (data.enquiry_type === "booking" && data.event_date) {
    const selectedDate = new Date(`${data.event_date}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (
      Number.isNaN(selectedDate.getTime()) ||
      selectedDate < today
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["event_date"],
        message: "Please select today or a future date.",
      });
    }
  }
});
