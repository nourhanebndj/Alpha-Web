import {
  SiOdoo,
  SiWordpress,
  SiWoocommerce,
  SiShopify,
  SiWebflow,
  SiPrestashop,
  SiFlutter,
  SiReact,
  SiNextdotjs,
  SiLaravel,
  SiNodedotjs,
} from "react-icons/si";

// Données communes à toutes les langues. Les textes sont dans src/locales/*.json :
// chaque tableau ci-dessous suit le même ordre que la liste correspondante.

export const NAV = [
  { href: "#services", key: "services" },
  { href: "#realisations", key: "projects" },
  { href: "#methode", key: "method" },
  { href: "#avis", key: "reviews" },
  { href: "#contact", key: "contact" },
];

export const TECHS = [
  { name: "Odoo", icon: SiOdoo },
  { name: "WordPress", icon: SiWordpress },
  { name: "WooCommerce", icon: SiWoocommerce },
  { name: "Shopify", icon: SiShopify },
  { name: "Webflow", icon: SiWebflow },
  { name: "PrestaShop", icon: SiPrestashop },
  { name: "Flutter", icon: SiFlutter },
  { name: "React", icon: SiReact },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "Laravel", icon: SiLaravel },
  { name: "Node.js", icon: SiNodedotjs },
];

// Tracés des icônes (24 × 24), dans l'ordre de « trades.list »
export const TRADE_ICONS = [
  "M7 3v7a3 3 0 0 0 6 0V3M10 3v18M17 21V3c3 1 4 4 4 8h-4",
  "M5 16H3v-3l3-1 3-5h6l4 5 2 1v3h-2M9 16h6M6 12h13M5 16a2 2 0 1 0 4 0a2 2 0 1 0-4 0M15 16a2 2 0 1 0 4 0a2 2 0 1 0-4 0",
  "M5 8h14l1 13H4zM8 8V6a4 4 0 0 1 8 0v2",
  "M4 5h16v16H4zM4 10h16M8 2v5M16 2v5M9 15l2 2 4-4",
  "M4 5h16M4 12h9M4 19h6M17 13a3.5 3.5 0 1 0 .01 0M20 20l2 2",
  "M3 8l9-5 9 5v9l-9 5-9-5zM3 8l9 5 9-5M12 13v9",
];

// id : nom des captures dans public/images/hero (-ordinateur.webp et -telephone.webp)
export const PROJECTS = [
  { id: "pointdelocation", url: "https://lepointdelocation.com/" },
  { id: "khidmacar", url: "https://khidmacar.com/" },
  { id: "legourmettlemcen", url: "https://www.legourmettlemcen.com/" },
];

// Fiche Google d'Alpha Web (lien de partage fourni par l'agence)
export const GOOGLE_PROFILE = "https://share.google/BYi8YOGcQWbDHY4wS";

// Relevé de la fiche Google, affiché tant que /api/google-reviews n'est pas configurée.
// Mettre à jour la note, le nombre d'avis et les avis quand ils changent sur Google.
export const GOOGLE_SNAPSHOT = {
  rating: 5,
  count: 6,
  url: GOOGLE_PROFILE,
  writeUrl: GOOGLE_PROFILE,
  reviews: [
    {
      author: "wafra a",
      authorUrl: null,
      photo: null,
      rating: 5,
      date: "2026-11-20",
      text: "Nourhane est une développeuse exceptionnelle ! Très professionnelle et réactive aux demandes, elle fait le travail demandé tres rapidement et efficacement, sa qualité de service et temps de réponse sont juste top!",
    },
  ],
};

export const CONTACT = {
  phone: "+213 550 56 08 68",
  tel: "tel:+213550560868",
  whatsapp: "213550560868",
};

export const SOCIALS = [
  { name: "Instagram", url: "https://www.instagram.com/alpha_web23/" },
  { name: "Facebook", url: "https://www.facebook.com/profile.php?id=100093267014202" },
  { name: "TikTok", url: "https://www.tiktok.com/@alpha.web66" },
];

// Simulateur de devis. Les libellés sont dans la clé « quote » de src/locales/*.json.
export const QUOTE = {
  types: [
    { id: "showcase", icon: "M3 5h18v14H3zM3 9h18M6 13h6M6 16h4", needs: ["design", "seo", "multilingual", "blog", "booking", "maintenance"] },
    { id: "store", icon: "M3 4h3l3 11h9l3-8H7M9 20h.01M17 20h.01", needs: ["design", "payment", "delivery", "stock", "seo", "multilingual", "maintenance"] },
    { id: "custom", icon: "M4 20l1-5L16 4l4 4L9 19zM13 7l4 4", needs: ["design", "accounts", "booking", "payment", "dashboard", "multilingual", "maintenance"] },
    { id: "mobile", icon: "M7 2h10v20H7zM11 18h2", needs: ["ios", "android", "design", "accounts", "push", "payment", "dashboard", "maintenance"] },
    { id: "erp", icon: "M4 20V10h4v10M10 20V4h4v16M16 20v-7h4v7M2 20h20", needs: ["sales", "stock", "clients", "invoices", "automation", "training", "maintenance"] },
  ],
  deadlines: ["asap", "quarter", "flexible"],
};
