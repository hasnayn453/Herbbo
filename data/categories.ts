export type Category = {
  id: string;
  name: string;
  href: string;
  bg: string;
  text: string;
  iconKey: "teal" | "amber" | "orange" | "emerald" | "rose" | "indigo";
};

export const CATEGORIES: Category[] = [
  {
    id: "weight-loss",
    name: "Weight Loss",
    href: "/weight-loss",
    bg: "bg-teal-50",
    text: "text-teal-700",
    iconKey: "teal",
  },
  {
    id: "health-guides",
    name: "Health Guides",
    href: "/health-guides",
    bg: "bg-emerald-50",
    text: "text-emerald-700",
    iconKey: "emerald",
  },
  {
    id: "top-selling",
    name: "Top Selling",
    href: "/top-selling",
    bg: "bg-rose-50",
    text: "text-rose-700",
    iconKey: "rose",
  },
  {
    id: "weight-gain",
    name: "Weight Gain",
    href: "/weight-gain",
    bg: "bg-indigo-50",
    text: "text-indigo-700",
    iconKey: "indigo",
  },
];
