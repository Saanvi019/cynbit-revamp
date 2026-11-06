export interface ProductFeature {
  title: string;
  subtitle?: string;
  icon?: string;
}

export interface ProductEngine {
  overline: string;
  heading: string;
  description: string;
  features: ProductFeature[];
}

export interface ProductModule {
  overline?: string;
  title: string;
  description?: string;
  badge?: string;
  items?: { label: string; sub?: string; icon?: string }[];
  metricValue?: string;
  metricLabel?: string;
}

export interface ProductVision {
  quote: string;
  subtitle: string;
  description?: string;
  pills?: string[];
}

export interface ProductUSP {
  number: string;
  title: string;
  description: string;
}

export interface ProductTheme {
  primary: string;
  primaryHover: string;
  primaryLight: string;
  accentBg: string;
  accentBorder: string;
  textColor: string;
  cardBg: string;
}

export interface Product {
  id: string;
  number: string;
  name: string;
  categoryTag: string;
  leadHeadline: string;
  description: string;
  ctaText: string;
  ctaLink: string;
  iconName: "rocket" | "building" | "sparkles";
  theme: ProductTheme;
  mainEngine: ProductEngine;
  modules: ProductModule[];
  vision: ProductVision;
  usps?: ProductUSP[];
}
