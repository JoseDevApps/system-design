export type GDMenuIcon = "overview" | "geovisor";

export type GDMenuItem = {
  label: string;
  href: string;
  icon: GDMenuIcon;
};

export const GD_MENU: GDMenuItem[] = [
  {
    label: "Informacion General",
    href: "/gd",
    icon: "overview",
  },
  {
    label: "Geovisor",
    href: "/gd/geovisor",
    icon: "geovisor",
  },
];
