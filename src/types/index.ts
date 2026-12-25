import type { IconType } from 'react-icons';

export interface NavItem {
  label: string;
  path: string;
}

export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  description: string;
  icon: IconType;
  features: string[];
  timecode: string;
}

export type PortfolioCategory =
  | 'Video Production'
  | 'Branding'
  | 'Photography'
  | 'Web Design'
  | 'Social Media'
  | 'Videography & Photography'
  | 'Professional Equipment'
  | 'Video';

export interface PortfolioItem {
  id: string;
  title: string;
  client: string;
  category: PortfolioCategory;
  year: string;
  image: string;
  /** Public Facebook video/reel URL. When set, the card plays it in place. */
  facebookVideoUrl?: string;
  description: string;
  tags: string[];
  featured?: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
  social: {
    linkedin?: string;
    twitter?: string;
    instagram?: string;
  };
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  avatar: string;
  rating: number;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: IconType;
}

export interface ValueItem {
  id: string;
  title: string;
  description: string;
  icon: IconType;
}

export interface StatItem {
  id: string;
  label: string;
  value: number;
  suffix?: string;
}

export interface ProcessStep {
  id: string;
  timecode: string;
  title: string;
  description: string;
}
