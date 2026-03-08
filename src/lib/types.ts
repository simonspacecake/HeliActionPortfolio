export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface ServiceCard {
  title: string;
  description: string;
  href: string;
  image: string;
}

export interface Stat {
  value: string;
  label: string;
}
