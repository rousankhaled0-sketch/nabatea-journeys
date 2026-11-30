// Type definitions and labels for tours.
// To add or edit a tour, change tours.json (not this file).
import toursJson from './tours.json';

export type TourCategory = 'day-trip' | 'multi-day' | 'desert';

export interface Tour {
  id: string;
  title: string;
  category: TourCategory;
  duration: string;
  days: number;
  priceFrom: number;
  currency: string;
  featured: boolean;
  image: string;
  imageAlt: string;
  summary: string;
  stops: string[];
  departsFrom: string;
}

// Labels shown on the filter buttons and card badges.
export const categoryLabels: Record<TourCategory, string> = {
  'day-trip': 'Day Trip',
  'multi-day': 'Multi-Day',
  desert: 'Desert & Adventure',
};

export const tours = toursJson as Tour[];
export const featuredTours = tours.filter((t) => t.featured);
