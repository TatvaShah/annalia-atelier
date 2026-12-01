import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "Annalia Atelier",
  tagline: "A private nail studio in Mississauga for Gel X, freestyle nail art and 3D designs.",
  category: "Gel X and nail art",
  schemaType: "BeautySalon",
  area: "Mississauga, ON",
  siteUrl: "https://annalia-atelier-ca.vercel.app",

  theme: {
    preset: "salon-chic",
  },

  hero: {
    eyebrow: "Nails in Mississauga",
    headline: "Gel X, freestyle nail art and 3D designs",
    subhead: "Annalia Atelier is a private nail studio in Mississauga offering Gel X sets and refills, freestyle nail art, and 3D and pearl designs. New clients are welcome, as posted. Book through the booking link.",
    images: [
      { src: "/images/post-1.jpg", alt: "A freestyle nail set with gold detailing from Annalia Atelier", width: 720, height: 1280 },
      { src: "/images/post-2.jpg", alt: "A soft pink pearl nail set from Annalia Atelier", width: 720, height: 1280 },
      { src: "/images/post-11.jpg", alt: "A Champagne and Rubies nail set from Annalia Atelier", width: 720, height: 1280 },
    ],
    secondaryCta: { label: "See the work", href: "#gallery" },
  },

  highlights: [
    "Gel X sets and refills",
    "Freestyle, 3D and pearl nail art",
    "Private studio in Mississauga",
    "New clients welcome",
  ],

  about: {
    title: "Welcome to Annalia Atelier",
    body: [
      "Annalia Atelier is a Mississauga private nail studio. The Instagram bio describes it as your international nail bestie, and posted work includes Gel X sets, freestyle nail art, 3D designs, pearl finishes and seasonal sets such as golden and fall nails.",
      "October posts showed the move into a new studio space in Mississauga. New clients are welcome, as posted. Book through the booking link, and check it for current availability.",
    ],
    image: { src: "/images/post-1.jpg", alt: "A freestyle nail set with gold detailing from Annalia Atelier", width: 720, height: 1280 },
  },

  menu: {
    label: "Services",
    title: "Nail services",
    variant: "list",
    showPrices: false,
    priceNote: "Pricing and availability are on the booking link and the Instagram highlights.",
    groups: [
      {
        title: "Nails",
        items: [
          { name: "Gel X sets and refills", description: "Posted work includes Gel X sets and freestyle refills." },
          { name: "Freestyle nail art", description: "Posted work includes custom freestyle designs, including a Champagne and Rubies set." },
          { name: "3D and pearl designs", description: "Posted work includes 3D designs and a pink pearl set." },
          { name: "Seasonal sets", description: "Posted sets include golden and fall nails." },
        ],
      },
    ],
    footnote: "Book through the booking link. The studio is in Mississauga.",
  },

  gallery: {
    title: "Recent sets",
    items: [
      { src: "/images/post-1.jpg", width: 720, height: 1280, alt: "A freestyle nail set with gold detailing from Annalia Atelier", caption: "A freestyle set", href: "https://www.instagram.com/reel/Df2MDMlTgEQ/" },
      { src: "/images/post-2.jpg", width: 720, height: 1280, alt: "A soft pink pearl nail set from Annalia Atelier", caption: "A pink pearl set", href: "https://www.instagram.com/reel/DfzfZbbTt7Y/" },
      { src: "/images/post-5.jpg", width: 720, height: 1280, alt: "A golden nail set from Annalia Atelier", caption: "Golden nails", href: "https://www.instagram.com/reel/DfcOexxTeK5/" },
      { src: "/images/post-6.jpg", width: 720, height: 1280, alt: "A fall nail set from Annalia Atelier", caption: "Fall nails", href: "https://www.instagram.com/reel/DfZvR1hzlCZ/" },
      { src: "/images/post-11.jpg", width: 720, height: 1280, alt: "A Champagne and Rubies nail set from Annalia Atelier", caption: "Champagne and Rubies", href: "https://www.instagram.com/reel/DfIuDtUz9Ej/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "annalia.atelier",
    embeds: ["https://www.instagram.com/reel/Df2MDMlTgEQ/", "https://www.instagram.com/reel/DfzfZbbTt7Y/", "https://www.instagram.com/reel/DfcOexxTeK5/"],
  },

  order: {
    label: "How to book",
    title: "Book an appointment",
    intro: "Book through the booking link in the Instagram bio. The studio is in Mississauga, and new clients are welcome.",
    headerCtaLabel: "Book now",
    dmMessage: "Hi Annalia Atelier! I would like to book.\nPreferred day:\nGel X, refill or nail art:",
    links: [
      { label: "Book now", href: "https://beacons.ai/annalia.atelier" },
      { label: "Message on Instagram", href: "https://ig.me/m/annalia.atelier" },
    ],
    note: "Private studio in Mississauga.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I book?", a: "Use the booking link in the Instagram bio." },
    { q: "Where is the studio?", a: "The Instagram bio lists Mississauga, ON. October posts showed a move into a new studio space." },
    { q: "Are new clients welcome?", a: "Yes, the Instagram bio says new clients are welcome." },
  ],

  contact: {
    title: "Contact",
    area: "Mississauga, ON",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/annalia.atelier/" },
      { label: "Booking link", href: "https://beacons.ai/annalia.atelier" },
    ],
  },

  seo: {
    title: "Annalia Atelier | Gel X and nail art in Mississauga",
    description: "Private nail studio in Mississauga offering Gel X sets and refills, freestyle nail art and 3D designs. New clients welcome. Book online.",
    keywords: ["Annalia Atelier", "Mississauga nails", "Gel X Mississauga", "nail art Mississauga"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
