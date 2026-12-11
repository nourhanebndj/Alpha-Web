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

export const SERVICE_ICONS = ["code", "mobile", "chart"];

export const STATS = [
  { n: 10, prefix: "+" },
  { n: 4, prefix: "" },
  { n: 3, prefix: "+" },
];

export const COMMITMENT_ICONS = ["team", "chat", "clock", "shield"];

export const PROJECTS = [
  { image: "/images/projects/khidmacar.webp", url: "https://khidmacar.com/" },
  { image: "/images/projects/pointdelocation.webp", url: "https://lepointdelocation.com/" },
  { image: "/images/projects/legourmettlemcen.webp", url: "https://www.legourmettlemcen.com/" },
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
  email: "contact@alphaweb.dz",
  phone: "+213 658 93 43 40",
  whatsapp: "213550560868",
};

// Simulateur de devis. Les libellés sont dans la clé « quote » de src/locales/*.json.
export const QUOTE = {
  types: [
    { id: "showcase", icon: "code", needs: ["design", "seo", "multilingual", "blog", "booking", "maintenance"] },
    { id: "store", icon: "cart", needs: ["design", "payment", "delivery", "stock", "seo", "multilingual", "maintenance"] },
    { id: "custom", icon: "pen", needs: ["design", "accounts", "booking", "payment", "dashboard", "multilingual", "maintenance"] },
    { id: "mobile", icon: "mobile", needs: ["ios", "android", "design", "accounts", "push", "payment", "dashboard", "maintenance"] },
    { id: "erp", icon: "chart", needs: ["sales", "stock", "clients", "invoices", "automation", "training", "maintenance"] },
  ],
  stages: ["idea", "new", "redesign"],
  deadlines: ["asap", "quarter", "flexible"],
};
