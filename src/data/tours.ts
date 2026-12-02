// Types only. To add or edit a tour, change tours.json (each text has "pt" and "en").
import toursJson from './tours.json';
type Text = { pt: string; en: string };
export type TourCategory = 'day-trip' | 'multi-day' | 'desert';
export interface Tour {
  id: string; category: TourCategory; days: number; priceFrom: number; currency: string; featured: boolean; image: string;
  title: Text; duration: Text; imageAlt: Text; summary: Text; stops: { pt: string[]; en: string[] };
}
export const tours = toursJson as Tour[];
export const featuredTours = tours.filter((t) => t.featured);
