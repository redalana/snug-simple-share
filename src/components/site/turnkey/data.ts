import {
  Heart,
  Scan,
  CircuitBoard,
  Stethoscope,
  Activity,
  Radiation,
  MoreHorizontal,
  Wrench,
  Headphones,
  Boxes,
  GraduationCap,
  TrendingUp,
  FileCheck2,
} from "lucide-react";

import heroCath from "@/assets/sol-carm.jpg";
import heroMri from "@/assets/sol-mri.jpg";
import heroCt from "@/assets/sol-ct.jpg";
import heroOr from "@/assets/sol-or.jpg";
import petImg from "@/assets/sol-petct.jpg";
import icuImg from "@/assets/why-cathlab.jpg";
import turnkeyHero from "@/assets/turnkey-hero.jpg";
import beyondCath from "@/assets/beyond-cathlab.jpg";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";
import abufarhaHq from "@/assets/abufarha-hq.jpg";

export {
  heroCath,
  heroMri,
  heroCt,
  heroOr,
  petImg,
  icuImg,
  turnkeyHero,
  beyondCath,
  project1,
  project2,
  project3,
  abufarhaHq,
};

/** Display names: turnkeyPage.departments.names (same order). */
export const DEPARTMENTS = [
  { id: "cath", icon: Heart },
  { id: "mri", icon: Scan },
  { id: "ct", icon: CircuitBoard },
  { id: "or", icon: Stethoscope },
  { id: "icu", icon: Activity },
  { id: "pet", icon: Radiation },
  { id: "more", icon: MoreHorizontal },
] as const;

/** Titles and copy: turnkeyPage.journey.phases (same order). */
export const PHASES = [
  { n: "01", img: project2 },
  { n: "02", img: heroMri },
  { n: "03", img: beyondCath },
  { n: "04", img: heroCt },
  { n: "05", img: heroCath },
  { n: "06", img: project3 },
  { n: "07", img: heroOr },
];

/** Text: turnkeyPage.inside.components (same order). */
export const COMPONENTS = [
  { id: "imaging", thumb: heroCath },
  { id: "table", thumb: heroOr },
  { id: "injector", thumb: heroCt },
  { id: "monitors", thumb: icuImg },
  { id: "workstation", thumb: heroMri },
  { id: "power", thumb: petImg },
];

export const HOTSPOTS = [
  { top: "24%", left: "62%" },
  { top: "18%", left: "34%" },
  { top: "48%", left: "78%" },
  { top: "58%", left: "48%" },
  { top: "72%", left: "26%" },
  { top: "80%", left: "68%" },
];

/** Scope and tag text: turnkeyPage.projects.items (same order). */
export const PROJECTS = [
  { country: "Egypt", iso: "EG", title: "National Heart Institute", year: "2024", image: project1 },
  { country: "Yemen", iso: "YE", title: "Al-Thawra General Hospital", year: "2023", image: project2 },
  { country: "Jordan", iso: "JO", title: "Al Bashir Hospital", year: "2023", image: project3 },
  { country: "Iraq", iso: "IQ", title: "Baghdad Teaching Hospital", year: "2024", image: heroOr },
];

export type Region = {
  /** English name: the key for translated labels. */
  name: string;
  /** ISO 3166 code for the translated country name; none for Somaliland. */
  iso?: string;
  flag: string;
  top: string;
  left: string;
  hub?: boolean;
  img: string;
  equipment: { label: string; qty: string }[];
};

export const REGIONS: Region[] = [
  {
    name: "Jordan",
    iso: "JO",
    flag: "🇯🇴",
    top: "46%",
    left: "50%",
    hub: true,
    img: abufarhaHq,
    equipment: [{ label: "Cath Lab / Heart Center", qty: "3" }],
  },
  {
    name: "Syria",
    iso: "SY",
    flag: "🇸🇾",
    top: "34%",
    left: "48%",
    img: project1,
    equipment: [
      { label: "Cath Lab", qty: "11" },
      { label: "MRI", qty: "2" },
      { label: "Eye LASIK Center", qty: "3" },
      { label: "IVF Center", qty: "2" },
    ],
  },
  {
    name: "Iraq",
    iso: "IQ",
    flag: "������",
    top: "38%",
    left: "58%",
    img: project2,
    equipment: [
      { label: "Cath Lab", qty: "9" },
      { label: "MRI", qty: "3" },
      { label: "Ultrasound", qty: "55" },
      { label: "CT Scanner", qty: "1" },
    ],
  },
  {
    name: "Yemen",
    iso: "YE",
    flag: "🇾🇪",
    top: "66%",
    left: "58%",
    img: project3,
    equipment: [
      { label: "Cath Lab", qty: "7" },
      { label: "MRI", qty: "2" },
      { label: "CT Scanner", qty: "1" },
      { label: "Cardiology Supplies", qty: "—" },
    ],
  },
  {
    name: "Egypt",
    iso: "EG",
    flag: "🇪🇬",
    top: "56%",
    left: "42%",
    img: heroCath,
    equipment: [{ label: "Cardiology Supplies", qty: "—" }],
  },
  {
    name: "Libya",
    iso: "LY",
    flag: "🇱🇾",
    top: "48%",
    left: "30%",
    img: heroMri,
    equipment: [
      { label: "Cath Lab", qty: "1" },
      { label: "IVF Center", qty: "1" },
      { label: "Ultrasound", qty: "3" },
      { label: "Digital X-ray", qty: "1" },
    ],
  },
  {
    name: "Somaliland",
    flag: "🇸🇴",
    top: "76%",
    left: "56%",
    img: icuImg,
    equipment: [
      { label: "Cath Lab", qty: "1" },
      { label: "Cardiology Supplies", qty: "—" },
    ],
  },
  {
    name: "Somalia",
    iso: "SO",
    flag: "🇸🇴",
    top: "84%",
    left: "60%",
    img: icuImg,
    equipment: [
      { label: "Cath Lab", qty: "1" },
      { label: "Cardiology Supplies", qty: "—" },
    ],
  },
  {
    name: "Uzbekistan",
    iso: "UZ",
    flag: "🇺🇿",
    top: "18%",
    left: "72%",
    img: heroCt,
    equipment: [
      { label: "Cath Lab", qty: "1" },
      { label: "Cardiology Supplies", qty: "—" },
    ],
  },
  {
    name: "Bangladesh",
    iso: "BD",
    flag: "🇧🇩",
    top: "48%",
    left: "90%",
    img: heroOr,
    equipment: [{ label: "Bone Density", qty: "2" }],
  },
];

/** Text: turnkeyPage.support.items (same order). */
export const SUPPORT = [
  { icon: Wrench },
  { icon: Headphones },
  { icon: Boxes },
  { icon: GraduationCap },
  { icon: TrendingUp },
  { icon: FileCheck2 },
];

