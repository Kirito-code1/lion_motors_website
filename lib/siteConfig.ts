/**
 * Site-wide configuration.
 *
 * Edit these values to update contact info, social links, and other
 * business details across the entire site in one place.
 */

export const siteConfig = {
  // Business name
  name: "Lion Motors",

  // Contact info
  phone: "+998 71 123 45 67",
  phoneRaw: "+998711234567", // tel: link format
  email: "info@lionmotors.uz",

  // Address
  address: "Tashkent, Uzbekistan",
  mapQuery: "Tashkent,Uzbekistan",

  // Working hours
  hours: "Mon–Sat: 9:00–18:00",

  // WhatsApp (international format, no +, no spaces)
  whatsapp: "998711234567",
  whatsappMessage: "Hello Lion Motors! I'm interested in your vehicles.",

  // Social media links
  social: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    telegram: "https://t.me/lionmotors",
    youtube: "https://youtube.com",
  },

  // Year founded (for stats / footer)
  foundedYear: 2008,

  // Google Analytics Measurement ID (leave empty to disable)
  gaMeasurementId: process.env.GA_MEASUREMENT_ID || "",
};

// Social media labels for the footer
export const socialLinks = [
  { label: "FB", href: siteConfig.social.facebook },
  { label: "IG", href: siteConfig.social.instagram },
  { label: "TG", href: siteConfig.social.telegram },
  { label: "YT", href: siteConfig.social.youtube },
];
