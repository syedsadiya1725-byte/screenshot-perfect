import { describe, expect, it } from "vitest";
import { mapsUrl, studioContact, whatsAppUrl } from "@/lib/studio-contact";

describe("Studio contact destinations", () => {
  it("opens WhatsApp for the provided studio number", () => {
    const url = new URL(whatsAppUrl());
    expect(url.origin).toBe("https://wa.me");
    expect(url.pathname).toBe("/919391261026");
  });
  it("prefills the exact requested enquiry message", () => {
    expect(new URL(whatsAppUrl()).searchParams.get("text")).toBe(
      "Hello! I visited THE BLUSH BRIDAL STUDIO website. I would like to enquire about your bridal makeup and beauty services. Please share the details.",
    );
  });
  it("uses the provided phone number for calls", () => {
    expect(studioContact.phone).toBe("+91 93912 61026");
    expect(studioContact.phoneUrl).toBe("tel:+919391261026");
  });
  it("uses the provided email address", () => {
    expect(studioContact.emailUrl).toBe("mailto:mariyum1717@gmail.com");
  });
  it("opens the provided Instagram profile", () => {
    expect(studioContact.instagramUrl).toBe("https://www.instagram.com/mariyum_bridal_artist/");
  });
  it("searches the supplied address without inventing coordinates", () => {
    const url = new URL(mapsUrl);
    expect(url.origin + url.pathname).toBe("https://www.google.com/maps/search/");
    expect(url.searchParams.get("api")).toBe("1");
    expect(url.searchParams.get("query")).toBe("Phool Bagh, Baba Nagar, Hyderabad, Telangana, India.");
  });
});