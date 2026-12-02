import { media } from "./studio-media";
export const categories = ["Bridal Makeup", "Mehendi Services", "Salon Services"] as const;
export const featured = [
  {
    title: "Bridal Makeup",
    description: "Timeless looks, thoughtfully created for your most beautiful moments.",
    image: media.bride,
    alt: "Indian bride with rose-toned makeup and traditional gold jewellery",
  },
  {
    title: "Mehendi Artistry",
    description: "Intricate designs that tell your story, one beautiful detail at a time.",
    image: media.mehendi,
    alt: "Intricate bridal mehendi on hands with gold bangles",
  },
  {
    title: "Salon & Beauty",
    description: "A little everyday luxury. Expert care for your hair, skin and self.",
    image: media.hair,
    alt: "Elegant bridal bun adorned with jasmine flowers",
  },
];
const rows: [string, (typeof categories)[number], string, number, string][] = [
  [
    "Traditional Bridal Makeup",
    "Bridal Makeup",
    "A radiant, timeless finish inspired by the beauty of Indian bridal traditions.",
    12000,
    media.bride,
  ],
  [
    "HD Bridal Makeup",
    "Bridal Makeup",
    "Camera-ready definition with a seamless, luminous finish.",
    16000,
    media.hero,
  ],
  [
    "Engagement Makeup",
    "Bridal Makeup",
    "Soft glamour and fresh, romantic colour for your first celebration.",
    7000,
    media.bride,
  ],
  [
    "Reception Makeup",
    "Bridal Makeup",
    "An elegant evening look with beautifully balanced definition.",
    9000,
    media.hero,
  ],
  [
    "Party Makeup",
    "Bridal Makeup",
    "A polished, expressive look for a special evening.",
    3500,
    media.bride,
  ],
  [
    "Hairstyling and Draping",
    "Bridal Makeup",
    "Beautifully sculpted hair and carefully finished saree or dupatta draping.",
    2500,
    media.hair,
  ],
  [
    "Bridal Mehendi",
    "Mehendi Services",
    "Detailed traditional patterns, personalised for your wedding story.",
    6000,
    media.mehendi,
  ],
  [
    "Arabic Mehendi",
    "Mehendi Services",
    "Flowing floral motifs and delicate negative space.",
    1500,
    media.mehendi,
  ],
  [
    "Traditional Mehendi",
    "Mehendi Services",
    "Classic Indian motifs with rich, intricate detailing.",
    2000,
    media.mehendi,
  ],
  [
    "Engagement Mehendi",
    "Mehendi Services",
    "Romantic, refined designs for your engagement celebration.",
    2500,
    media.mehendi,
  ],
  [
    "Guest Mehendi",
    "Mehendi Services",
    "Beautiful, light designs for your loved ones.",
    500,
    media.mehendi,
  ],
  [
    "Hair Styling",
    "Salon Services",
    "From soft waves to elegant updos, a finish that feels like you.",
    1500,
    media.hair,
  ],
  [
    "Hair Treatments",
    "Salon Services",
    "Restorative rituals for smoother, softer-looking hair.",
    2000,
    media.hair,
  ],
  [
    "Facial Services",
    "Salon Services",
    "A relaxing facial ritual for fresh, glowing skin.",
    1800,
    media.studio,
  ],
  [
    "Skin Care",
    "Salon Services",
    "Thoughtful skin-focused rituals tailored to your beauty routine.",
    1500,
    media.studio,
  ],
  [
    "Basic Beauty Services",
    "Salon Services",
    "Essential grooming and finishing touches in a calm setting.",
    500,
    media.studio,
  ],
];
export const services = rows.map(([name, category, description, price, image]) => ({
  name,
  category,
  description,
  price,
  image,
}));
export const packages = [
  {
    name: "Basic Bridal Package",
    price: 15000,
    subtitle: "Beautiful essentials for your big day.",
    features: [
      "Traditional bridal makeup",
      "Bridal hairstyling",
      "Saree or dupatta draping",
      "Look consultation",
    ],
    featured: false,
  },
  {
    name: "Premium Bridal Package",
    price: 25000,
    subtitle: "A little more magic, in every detail.",
    features: [
      "HD bridal makeup",
      "Bridal hairstyling & draping",
      "Engagement makeup",
      "Basic bridal mehendi",
      "Look consultation",
    ],
    featured: true,
  },
  {
    name: "Complete Bridal Package",
    price: 40000,
    subtitle: "Every celebration. One beautiful journey.",
    features: [
      "HD bridal makeup",
      "Engagement & reception makeup",
      "Bridal hairstyling & draping",
      "Detailed bridal mehendi",
      "Pre-bridal facial ritual",
      "Look consultation",
    ],
    featured: false,
  },
];
export const gallery = [
  { id: 1, image: media.bride, category: "Bridal Makeup", title: "The rose bridal look" },
  { id: 2, image: media.mehendi, category: "Mehendi", title: "A story in every detail" },
  { id: 3, image: media.hair, category: "Hairstyles", title: "Jasmine & elegance" },
  { id: 4, image: media.hero, category: "Bridal Makeup", title: "The ivory bridal look" },
  { id: 5, image: media.studio, category: "Studio", title: "A space to feel beautiful" },
  { id: 6, image: media.bride, category: "Beauty Looks", title: "Soft rose beauty" },
];
export const money = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
