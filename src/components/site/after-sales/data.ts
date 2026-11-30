import { COMPANY, telHref, whatsappUrl } from "@/config/companyFacts";
import {
  Phone,
  MessageSquare,
  Activity,
  Wrench,
  Users,
  Radio,
  Truck,
  Cog,
  Gauge,
  CheckCircle2,
  Mail,
} from "lucide-react";

import heroImg from "@/assets/aftersales-hero.jpg";
import remoteImg from "@/assets/aftersales-remote-engineer.jpg";
import warehouseImg from "@/assets/aftersales-warehouse.jpg";
import engineeringImg from "@/assets/aftersales-engineering.jpg";
import ctaImg from "@/assets/aftersales-cta.jpg";
import mriImg from "@/assets/sol-mri.jpg";
import ctImg from "@/assets/sol-ct.jpg";
import cathLabImg from "@/assets/hero-cathlab.jpg";
import petctImg from "@/assets/sol-petct.jpg";
import ultrasoundImg from "@/assets/sol-ultrasound.jpg";
import xrayImg from "@/assets/sol-xray.jpg";
import mammoImg from "@/assets/sol-mammo.jpg";
import carmImg from "@/assets/sol-carm.jpg";

export { heroImg, remoteImg, warehouseImg, engineeringImg, ctaImg };

/** Text (name, status, last seen) is in messages afterSalesPage.remote.status, same order. */
export const LIVE_STATUS = [
  { health: 99, tone: "emerald" },
  { health: 98, tone: "emerald" },
  { health: 100, tone: "sky" },
  { health: null, tone: "amber" },
] as const;

export const TONE_MAP: Record<string, { dot: string; text: string; bg: string; bar: string }> = {
  emerald: {
    dot: "bg-emerald-500",
    text: "text-emerald-600",
    bg: "bg-emerald-50",
    bar: "bg-emerald-500",
  },
  sky: { dot: "bg-sky-500", text: "text-sky-600", bg: "bg-sky-50", bar: "bg-sky-500" },
  amber: { dot: "bg-amber-500", text: "text-amber-600", bg: "bg-amber-50", bar: "bg-amber-500" },
};

/** Step text is in messages afterSalesPage.journey.steps, same order. */
export const JOURNEY_ICONS = [Phone, Activity, Users, Truck, Wrench, Gauge, CheckCircle2];

/** name is the English value saved with service requests; labels are in messages afterSalesPage.gallery.names. */
export const EQUIPMENT = [
  { name: "MRI Systems", href: "/products/mri-scanners", img: mriImg },
  { name: "CT Scanners", href: "/products/ct-scanners", img: ctImg },
  { name: "Cath Lab Systems", href: "/products/cath-lab", img: cathLabImg },
  { name: "PET / CT", href: "/products/pet-ct-scanners", img: petctImg },
  { name: "Ultrasound", href: "/products/others", img: ultrasoundImg },
  { name: "X-Ray Systems", href: "/products/x-ray-systems", img: xrayImg },
  { name: "Mammography", href: "/products/mammography-systems", img: mammoImg },
  { name: "C-Arm Systems", href: "/products/c-arm-systems", img: carmImg },
];

export type EquipmentItem = (typeof EQUIPMENT)[number];

/** Labels are in messages afterSalesPage.parts.modules, same order. */
export const PART_MODULES = [{ id: "mri" }, { id: "ct" }, { id: "cath" }, { id: "petct" }, { id: "cal" }];

export const CONTACT_CHANNELS = [
  {
    icon: Phone,
    value: COMPANY.mobile,
    href: telHref(COMPANY.mobile),
    accent: "text-primary",
  },
  {
    icon: MessageSquare,
    value: COMPANY.mobile,
    href: whatsappUrl(),
    accent: "text-emerald-400",
  },
  {
    icon: Mail,
    value: COMPANY.email,
    href: `mailto:${COMPANY.email}`,
    accent: "text-sky-400",
  },
];

/** Category ids; labels are in messages afterSalesPage.faq.cats, same order. */
export const FAQ_CATS = ["All", "Service", "Warranty", "Parts", "Training"] as const;
export type FaqCat = (typeof FAQ_CATS)[number];

/** Question/answer text is in messages afterSalesPage.faq.items, same order. */
export const FAQS: { cat: Exclude<FaqCat, "All"> }[] = [
  { cat: "Service" },
  { cat: "Service" },
  { cat: "Warranty" },
  { cat: "Training" },
  { cat: "Service" },
  { cat: "Parts" },
];

// Re-export icons commonly used by children
export { Radio, Cog };
