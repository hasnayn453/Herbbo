export type Category = {
  id: string;
  name: string;
  href: string;
  bg: string;
  text: string;
  iconKey: "teal" | "amber" | "orange" | "emerald" | "rose" | "indigo";
};

export const CATEGORIES: Category[] = [];
