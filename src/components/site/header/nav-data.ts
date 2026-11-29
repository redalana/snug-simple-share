import type { ComponentType, SVGProps } from "react";
import {
  Facebook,
  HeartPulse,
  Activity,
  ScanLine,
  Magnet,
  Aperture,
  Radiation,
  CircleDot,
  Bone,
  Waves,
  LayoutGrid,
  Layers3,
} from "lucide-react";

import type { Messages } from "@/lib/i18n";

export type NavItem = {
  /** Key into the interface text (messages.nav) — also used for styling rules. */
  id: keyof Messages["nav"];
  label: string;
  href: string;
  dropdown?: { label: string; href: string }[];
};

export const NAV: NavItem[] = [
  { id: "home", label: "Home", href: "/" },
  { id: "products", label: "All Products", href: "/products", dropdown: [] },
  { id: "services", label: "Services", href: "/services" },
  { id: "turnkey", label: "Turnkey", href: "/turnkey" },
  { id: "afterSales", label: "After Sales", href: "/after-sales" },
  {
    id: "brands",
    label: "Brands",
    href: "/brands",
    dropdown: [{ label: "All Brands", href: "/brands" }],
  },
  { id: "about", label: "About Us", href: "/about" },

  { id: "knowledge", label: "Knowledge Center", href: "/blog" },
  { id: "catalog", label: "Catalog Library", href: "/catalog-library" },
  { id: "contact", label: "Contact Us", href: "/contact" },
];

export type ProductCategory = {
  label: string;
  /** Full category name used by the PortfolioBrowser filter (matches PRIMARY_CATEGORIES). */
  category: string | null;
  /** SEO landing page path (kept for direct URL / search-engine access). */
  seoPath: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
};

/** "/products/cath-lab" → "cath-lab", the key into messages.categories. */
export function categoryKey(seoPath: string): keyof Messages["categories"] {
  return (seoPath.split("/").pop() ?? "others") as keyof Messages["categories"];
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    label: "Cath Lab Systems",
    category: "Cath Lab Systems",
    seoPath: "/products/cath-lab",
    Icon: HeartPulse,
  },
  {
    label: "Drug-Eluting Stents (DES)",
    category: null,
    seoPath: "/products/drug-eluting-stents",
    Icon: Activity,
  },
  {
    label: "PET/CT Scanners",
    category: "PET/CT Scanners",
    seoPath: "/products/pet-ct-scanners",
    Icon: ScanLine,
  },
  {
    label: "CT Scanners",
    category: "CT Scanners",
    seoPath: "/products/ct-scanners",
    Icon: Layers3,
  },
  {
    label: "MRI Scanners",
    category: "MRI Scanners",
    seoPath: "/products/mri-scanners",
    Icon: Magnet,
  },
  {
    label: "C-Arm Systems",
    category: "C-Arms",
    seoPath: "/products/c-arm-systems",
    Icon: Aperture,
  },
  {
    label: "X-Ray Systems",
    category: "X-Ray Systems",
    seoPath: "/products/x-ray-systems",
    Icon: Radiation,
  },
  {
    label: "Mammography Systems",
    category: "Mammography",
    seoPath: "/products/mammography-systems",
    Icon: CircleDot,
  },
  {
    label: "Bone Densitometers (DEXA)",
    category: "Bone Densitometers (DEXA)",
    seoPath: "/products/bone-densitometers",
    Icon: Bone,
  },
  {
    label: "Lithotripsy (ESWL)",
    category: "Lithotripsy Systems",
    seoPath: "/products/lithotripsy-eswl",
    Icon: Waves,
  },
  { label: "Others", category: null, seoPath: "/products/others", Icon: LayoutGrid },
];

// Official social profiles. Add entries here once real URLs exist — the
// header/mobile menu iterates this array, so leaving it empty simply hides
// the group (no `href="#"` placeholders reach production).
export const SOCIALS: {
  label: string;
  href: string;
  Icon: typeof Facebook;
  hover: string;
}[] = [];

export const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "fr", label: "Français" },
  { code: "es", label: "Español" },
] as const;

// Brand roster lives in a single source of truth: src/lib/brands-data.ts
