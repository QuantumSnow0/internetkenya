export type Provider = {
  id: string;
  name: string;
  logo: string;
};

/** Internet providers — add entries here; place logo files in `public/logos/` */
export const providers: Provider[] = [
  {
    id: "safaricom",
    name: "Safaricom",
    logo: "/logos/safaricom-logo.png",
  },
  {
    id: "airtel",
    name: "Airtel",
    logo: "/logos/airtel-logo.png",
  },
  {
    id: "savanna",
    name: "Savanna Fibre",
    logo: "/logos/savanna-logo.png",
  },
];
