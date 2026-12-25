import type { PortfolioItem } from '@/types';
import P1 from '@/assets/P1.jpg';
import P3 from '@/assets/P3.jpg';
import equipmentTelephoto from '@/assets/equipment-telephoto.jpg';

export const portfolioItems: PortfolioItem[] = [
  {
    id: 'aurora-skincare-launch',
    title: 'Making Highlights video',
    client: 'Aurora Cosmetics',
    category: 'Video Production',
    year: '2025',
    image: P1,
    facebookVideoUrl: 'https://www.facebook.com/reel/2274501226653273',
    description:
      'A 90-second brand film built around Aurora\u2019s product launch, shot over two days on location with a five-person crew, edited for both broadcast and social cutdowns.',
    tags: ['Brand Film', 'Color Grade', 'Sound Design'],
    featured: true,
  },
  {
    id: 'nordic-coffee-identity',
    title: 'Video and Photo Production Services',
    client: 'Nordic Coffee Co.',
    category: 'Videography & Photography',
    year: '2025',
    image: P1,
    description:
      'A full identity system for a specialty roaster — wordmark, packaging, and a flexible grid system used across bags, cups, and signage.',
    tags: ['Logo', 'Packaging', 'Guidelines'],
    featured: true,
  },
  {
    id: 'pulse-fitness-campaign',
    title: 'Pulse Fitness Campaign',
    client: 'Pulse Fitness',
    category: 'Photography',
    year: '2024',
    image: P3,
    description:
      'A two-day studio and on-location shoot producing over 200 final assets for web, OOH, and in-app campaign placements.',
    tags: ['Campaign', 'Studio Lighting', 'Retouching'],
  },
  {
    id: 'lumen-architects-site',
    title: 'High-Quality Equipment. High-Quality Results',
    client: 'Lumen Architects',
    category: 'Professional Equipment',
    year: '2025',
    image: equipmentTelephoto,
    description:
      'A portfolio website built to load instantly on slow connections while still showcasing large-format architectural photography.',
    tags: ['Web Design', 'Next.js', 'Performance'],
    featured: true,
  },
  {
    id: 'haven-hotels-reels',
    title: 'Haven Hotels Reels Series',
    client: 'Haven Hotels',
    category: 'Social Media',
    year: '2024',
    image: P1,
    description:
      'A 12-month short-form content system across three properties, growing combined Instagram following by 64% in nine months.',
    tags: ['Short-form Video', 'Content Strategy'],
  },
  {
    id: 'verge-app-launch',
    title: 'Verge App Launch Spot',
    client: 'Verge Technologies',
    category: 'Video',
    year: '2024',
    image: P1,
    description:
      'A 30-second product spot for Verge\u2019s app launch, combining live action with motion graphic UI overlays.',
    tags: ['Commercial', 'Motion Graphics'],
  },
  {
    id: 'wildflower-market-branding',
    title: 'Wildflower Market Rebrand',
    client: 'Wildflower Market',
    category: 'Branding',
    year: '2024',
    image: P1,
    description:
      'A full rebrand for a regional grocery chain spanning logo, signage, and a new packaging language for private-label goods.',
    tags: ['Rebrand', 'Signage', 'Print'],
  },
  {
    id: 'orbit-studio-portraits',
    title: 'Orbit Studio Team Portraits',
    client: 'Orbit Studio',
    category: 'Photography',
    year: '2023',
    image: P1,
    description:
      'Editorial-style team portraits and workspace photography for Orbit Studio\u2019s About page and press kit.',
    tags: ['Editorial', 'Portraits'],
  },
  {
    id: 'basecamp-outfitters-ecommerce',
    title: 'Basecamp Outfitters E-Commerce',
    client: 'Basecamp Outfitters',
    category: 'Web Design',
    year: '2023',
    image: P1,
    description:
      'A custom e-commerce build with a product configurator, cutting checkout time by 40% in post-launch testing.',
    tags: ['E-Commerce', 'UX Design'],
  },
  {
    id: 'cinder-grill-promo',
    title: 'Cinder Grill Social Promo',
    client: 'Cinder Grill House',
    category: 'Social Media',
    year: '2023',
    image: P1,
    description:
      'A launch-week social campaign for a new restaurant concept, combining motion graphics with on-site food photography.',
    tags: ['Campaign', 'Photography', 'Social'],
  },
  {
    id: 'meridian-bank-explainer',
    title: 'Meridian Bank Explainer Series',
    client: 'Meridian Bank',
    category: 'Video Production',
    year: '2023',
    image: P1,
    description:
      'A six-part 2D animated explainer series simplifying financial products for a younger banking audience.',
    tags: ['Animation', '2D Motion'],
  },
  {
    id: 'sable-jewelry-lookbook',
    title: 'Sable Jewelry Lookbook',
    client: 'Sable Jewelry',
    category: 'Photography',
    year: '2022',
    image: P1,
    description:
      'A seasonal lookbook combining macro product photography with styled lifestyle imagery for the brand\u2019s catalog.',
    tags: ['Lookbook', 'Product Photography'],
  },
];

export const portfolioCategories: PortfolioItem['category'][] = [
  'Video Production',
  'Branding',
  'Photography',
  'Web Design',
  'Social Media',
];
