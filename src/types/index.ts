// ============================================================================
// Shared domain types for the lanthaacestate real-estate portfolio site.
// Centralising these keeps data files, components, and pages in sync.
// ============================================================================

export type ProjectStatus = "Completed" | "Available" | "Ongoing";

export type PropertyType =
  | "Villa"
  | "Apartment"
  | "Townhouse"
  | "Penthouse"
  | "Office"
  | "Land";

export interface NavLink {
  label: string;
  href: string;
}

export interface CompanyStat {
  id: string;
  value: number;
  suffix?: string;
  label: string;
}

export interface Service {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  icon: string;
  highlights: string[];
}

export interface PortfolioProject {
  slug: string;
  title: string;
  location: string;
  category: PropertyType;
  status: ProjectStatus;
  year: string;
  size: string;
  image: string;
  gallery: string[];
  description: string;
  excerpt: string;
  client?: string;
  architect?: string;
}

export interface Property {
  slug: string;
  name: string;
  location: string;
  type: PropertyType;
  status: ProjectStatus;
  size: string;
  bedrooms?: number;
  bathrooms?: number;
  price?: string;
  image: string;
  gallery: string[];
  description: string;
  features: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  category: string;
  author: string;
  authorRole: string;
  date: string;
  readTime: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  quote: string;
  rating: number;
  image: string;
}

export interface ValueProposition {
  title: string;
  description: string;
  icon: string;
}
