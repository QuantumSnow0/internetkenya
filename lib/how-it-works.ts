export type HowItWorksStep = {
  id: string;
  title: string;
  icon: string;
};

/** How it works steps — add entries here; place icons in `public/icons/` */
export const howItWorksSteps: HowItWorksStep[] = [
  {
    id: "search",
    title: "Search for plans nearby",
    icon: "/icons/search-icon.svg",
  },
  {
    id: "compare",
    title: "Compare your options",
    icon: "/icons/price-focused.svg",
  },
  {
    id: "purchase",
    title: "Purchase online or over the phone",
    icon: "/icons/shopping-cart.svg",
  },
];

export const howItWorksContent = {
  titleLine1: "Why choose",
  titleLine2: "Internet Kenya?",
  description:
    "We partner with leading internet providers so you're guaranteed accurate plans and prices.",
};
