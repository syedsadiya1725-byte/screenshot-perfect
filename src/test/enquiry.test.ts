import { describe, it, expect } from "vitest";
import { enquirySchema } from "@/lib/enquiry";
const valid = {
  name: "Demo Visitor",
  phone: "9876543210",
  service: "Bridal Makeup",
  enquiry_type: "general",
  message: "A bridal look for my wedding celebration.",
};
const future = new Date(Date.now() + 30 * 864e5).toISOString().slice(0, 10);
describe("Enquiry requirements", () => {
  it("accepts a valid general enquiry", () => {
    expect(enquirySchema.safeParse(valid).success).toBe(true);
  });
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
  it("requires an event date for booking requests", () => {
    expect(enquirySchema.safeParse({ ...valid, enquiry_type: "booking" }).success).toBe(false);
    expect(
      enquirySchema.safeParse({ ...valid, enquiry_type: "booking", event_date: future }).success,
    ).toBe(true);
  });
  it("rejects past event dates for bookings", () => {
    expect(
      enquirySchema.safeParse({ ...valid, enquiry_type: "booking", event_date: "2000-01-01" })
        .success,
    ).toBe(false);
  });
});
