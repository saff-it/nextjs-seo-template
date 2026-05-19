// ============================================================
// SINGLE SOURCE OF TRUTH — adatta questi valori al tuo business
// ============================================================

export const business = {
  name: "Business Name",
  legalName: "Business Name Pty Ltd",
  tagline: "Your tagline here.",
  description:
    "One or two sentences describing the business, location, and key trust signals.",
  founded: 2010,
  jobsCompleted: 5000,
  licenseNumber: "LICENSE-NUMBER",
  address: {
    street: "123 Main Street",
    suburb: "Suburb",
    state: "STATE",
    postcode: "0000",
    country: "AU",
    formatted: "123 Main Street, Suburb STATE 0000",
  },
  phone: "(00) 0000 0000",
  phoneE164: "+610000000000",
  email: "hello@yourbusiness.com",
  hours: [
    { day: "Mon–Fri", open: "07:00", close: "18:00" },
    { day: "Saturday", open: "08:00", close: "16:00" },
    { day: "Sunday", open: "Emergency only", close: "" },
  ],
  serviceAreas: [
    "Suburb 1",
    "Suburb 2",
    "Suburb 3",
    "Suburb 4",
    "Suburb 5",
    "Suburb 6",
  ],
  socials: {
    google: "https://g.page/your-business",
    instagram: "https://instagram.com/yourbusiness",
    facebook: "https://facebook.com/yourbusiness",
  },
  review: {
    rating: 4.9,
    count: 200,
    source: "Google",
  },
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://yourbusiness.com",
} as const;

export type Business = typeof business;
