import { describe, it, expect } from "vitest";
import { enquirySchema, enquiryText, placeholderWhatsAppUrl } from "@/lib/enquiry";
const valid = {
  name: "Demo Visitor",
  phone: "9876543210",
  service: "Bridal Makeup",
  message: "A bridal look for my wedding celebration.",
};
describe("Demo enquiry requirements", () => {
  it("requires a name", () => {
    expect(enquirySchema.safeParse({ ...valid, name: "" }).success).toBe(false);
  });
  it("requires a valid phone", () => {
    expect(enquirySchema.safeParse({ ...valid, phone: "123" }).success).toBe(false);
  });
  it("requires a service from the menu", () => {
    expect(enquirySchema.safeParse({ ...valid, service: "" }).success).toBe(false);
  });
  it("requires a message", () => {
    expect(enquirySchema.safeParse({ ...valid, message: "" }).success).toBe(false);
  });
  it("handles valid enquiries without pretending to send or book", () => {
    const text = enquiryText(valid);
    expect(text).toContain(valid.message);
    expect(text).toContain("This enquiry has not been sent. No appointment is booked.");
  });
  it("validates again before preparing a file", () => {
    expect(() => enquiryText({ ...valid, phone: "invalid" })).toThrow();
  });
  it("uses only the explicit nonworking WhatsApp placeholder and encoded text", () => {
    const url = new URL(placeholderWhatsAppUrl());
    expect(url.pathname).toBe("/910000000000");
    expect(url.searchParams.get("text")).toContain("portfolio demonstration");
  });
});
