import { NavItem } from "./types";

export const navItems: NavItem[] = [
  {
    label: "Experience",
    href: "/experience",
    children: [
      { label: "All Experiences", href: "/experience" },
      { label: "Alpine Scenic Tours", href: "/experience/scenic-tours" },
      { label: "Heli-Skiing", href: "/experience/heli-skiing" },
      { label: "Private Transfer", href: "/experience/private-transfer" },
    ],
  },
  {
    label: "Rescue",
    href: "/rescue",
    children: [
      { label: "Mountain Rescue", href: "/rescue" },
    ],
  },
  {
    label: "Operations",
    href: "/operations",
    children: [
      { label: "Overview", href: "/operations" },
      { label: "Cargo & Logistics", href: "/operations/cargo" },
      { label: "Aerial Media", href: "/operations/aerial-media" },
    ],
  },
  {
    label: "Training Centre",
    href: "/training",
    children: [
      { label: "Training Overview", href: "/training" },
    ],
  },
  {
    label: "Company",
    href: "/company",
    children: [
      { label: "About Us", href: "/company" },
    ],
  },
  {
    label: "Shop",
    href: "/shop",
  },
];
