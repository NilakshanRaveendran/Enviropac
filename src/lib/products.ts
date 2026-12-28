import type { StaticImageData } from "next/image";
import compostable from "@/assets/photo-compostable-bag.jpg";
import film from "@/assets/photo-film.jpg";
import garbage from "@/assets/photo-garbage.jpg";
import medical from "@/assets/photo-medical.jpg";
import pellets from "@/assets/photo-pellets.jpg";
import retail from "@/assets/photo-retail.jpg";

export type Range = {
  slug: string;
  name: string;
  /** Lead line on the products page. */
  summary: string;
  /** Short line on cards. */
  card: string;
  items: { name: string; use?: string }[];
  photo: StaticImageData;
  /** The mobile frames use a different photo for this range. */
  photoMobile?: StaticImageData;
  alt: string;
};

export const ranges: Range[] = [
  {
    slug: "garbage-bags",
    name: "Garbage bags",
    summary: "Everyday liners through to heavy bags for sites and institutions.",
    card: "Regular to extra strong, for offices, sites and institutions.",
    items: [
      { name: "Black and clear bags", use: "Offices, retail, facilities" },
      { name: "Heavy-duty bags", use: "Construction, industrial" },
      { name: "Recycled-content bags", use: "General waste" },
    ],
    photo: pellets,
    photoMobile: garbage,
    alt: "Shredded recycled plastic held in an open hand",
  },
  {
    slug: "compostable-bags-and-film",
    name: "Compostable bags and film",
    summary: "Bags and film for food scraps, where a composting program accepts them.",
    card: "For kitchens, food service and organic waste collection.",
    items: [
      { name: "Kitchen caddy bags", use: "Homes, small kitchens" },
      { name: "Bin and cart liners", use: "Food service, institutions" },
      { name: "Compostable film", use: "Converters, packers" },
    ],
    photo: compostable,
    alt: "Nectarines in a clear bag printed Bio Compostable",
  },
  {
    slug: "retail-packaging",
    name: "Retail packaging",
    summary: "Carrier bags and printed packaging that carry your brand.",
    card: "Carrier bags and custom printed packaging for shops and brands.",
    items: [
      { name: "Carrier bags", use: "Shops, grocery" },
      { name: "Bags on a roll (PTO)", use: "Produce, bulk, bakery" },
      { name: "Custom printed bags", use: "Brands, events" },
    ],
    photo: retail,
    alt: "Shopper carrying a green reusable bag in a produce aisle",
  },
  {
    slug: "film-solutions",
    name: "Film solutions",
    summary: "Film for your own packing line or converting equipment.",
    card: "Rolls, tubing and sheeting ready for your own line.",
    items: [
      { name: "Rollstock", use: "Packing lines" },
      { name: "Tubing and sheeting", use: "Industrial, covers" },
      { name: "Printed film", use: "Food, consumer goods" },
    ],
    photo: film,
    alt: "Close view of translucent green plastic film",
  },
];

/**
 * Ranges introduced by the new home page. They have their own pages, but are
 * not on the products page yet, as its design shows four.
 */
export const newRanges: Range[] = [
  {
    slug: "food-bags",
    name: "Food bags",
    summary: "Clear, clean bags that keep fresh food easy to see and carry.",
    card: "Clear, clean bags that keep fresh food easy to see and carry.",
    items: [{ name: "Produce bags on a roll" }, { name: "Bakery bags" }, { name: "Freezer bags" }],
    photo: retail,
    alt: "Shopper choosing fresh produce in a grocery aisle",
  },
  {
    slug: "medical-bags",
    name: "Medical bags",
    summary: "For clinics, labs and care homes that sort waste and linen safely.",
    card: "For clinics, labs and care homes that sort waste and linen safely.",
    items: [{ name: "Clinical waste bags" }, { name: "Soiled linen bags" }, { name: "Specimen bags" }],
    photo: medical,
    alt: "Specimen tube sealed in a clear biohazard bag",
  },
];

export const allRanges = [...ranges, ...newRanges];

export type HomeRange = {
  slug: string;
  name: string;
  text: string;
  items: string[];
  photo: StaticImageData;
  /** Zoomed-in part of the photo, as percentages of the frame: left, top, width, height. */
  crop?: [number, number, number, number];
};

/** The six ranges as the home page, menu and footer name and order them. */
export const homeRanges: HomeRange[] = [
  {
    slug: "film-solutions",
    name: "Film",
    text: "Rolls, tubing and sheeting for your own packing or converting line.",
    items: ["Rollstock", "Tubing and sheeting", "Printed film"],
    photo: film,
  },
  {
    slug: "garbage-bags",
    name: "Garbage bags",
    text: "From light office liners to heavy bags for sites and institutions.",
    items: ["Black and clear bags", "Heavy-duty bags", "Recycled-content bags"],
    photo: garbage,
  },
  {
    slug: "compostable-bags-and-film",
    name: "Compostable bags",
    text: "For food scraps, where a composting program accepts them.",
    items: ["Kitchen caddy bags", "Bin and cart liners", "Compostable film"],
    photo: compostable,
  },
  {
    slug: "food-bags",
    name: "Food bags",
    text: "Clear, clean bags that keep fresh food easy to see and carry.",
    items: ["Produce bags on a roll", "Bakery bags", "Freezer bags"],
    photo: retail,
    crop: [0, -76.05, 200, 380.23],
  },
  {
    slug: "retail-packaging",
    name: "Retail bags",
    text: "Carrier bags and printed packaging that carry your brand out of the door.",
    items: ["Carrier bags", "Custom printed bags", "Private-label packs"],
    photo: retail,
    crop: [-54.84, -92.02, 161.29, 306.75],
  },
  {
    slug: "medical-bags",
    name: "Medical bags",
    text: "For clinics, labs and care homes that sort waste and linen safely.",
    items: ["Clinical waste bags", "Soiled linen bags", "Specimen bags"],
    photo: medical,
  },
];

export const rangeHref = (slug: string) => `/products/${slug}`;
