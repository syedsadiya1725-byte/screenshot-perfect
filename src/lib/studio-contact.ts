export const studioContact = {
  phone: "+91 93912 61026",
  phoneUrl: "tel:+919391261026",
  email: "mariyum1717@gmail.com",
  emailUrl: "mailto:mariyum1717@gmail.com",
  address: "Phool Bagh, Baba Nagar, Hyderabad, Telangana, India.",
  instagram: "@mariyum_bridal_artist",
  instagramUrl: "https://www.instagram.com/mariyum_bridal_artist/",
} as const;

export const whatsAppMessage =
  "Hello! I visited THE BLUSH BRIDAL STUDIO website. I would like to enquire about your bridal makeup and beauty services. Please share the details.";

export function whatsAppUrl() {
  return `https://wa.me/919391261026?text=${encodeURIComponent(whatsAppMessage)}`;
}

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(studioContact.address)}`;