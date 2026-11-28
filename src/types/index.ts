export type Language = 'id' | 'en';
export type Theme = 'light' | 'dark';

export interface LocalizedText {
  id: string;
  en: string;
}

export type DestinationCategory =
  | 'Pantai'
  | 'Gunung'
  | 'Air Terjun'
  | 'Gili & Pulau'
  | 'Budaya'
  | 'Hidden Gems'
  | 'Petualangan';

export type LombokRegion =
  | 'Lombok Tengah'
  | 'Lombok Utara'
  | 'Lombok Timur'
  | 'Lombok Barat'
  | 'Mataram';

export type MediaVariant =
  | { type: 'photo'; src: string; objectPosition?: string }
  | {
      type: 'plate';
      motif: 'waterfall' | 'bay' | 'surf' | 'island' | 'savanna' | 'culinary-satay' | 'culinary-sambal' | 'culinary-rice' | 'culinary-sweet' | 'culture-dance' | 'culture-craft' | 'activity-dive' | 'activity-para' | 'activity-camp';
      palette: 'ocean' | 'emerald' | 'sunset' | 'sand' | 'spice';
      label: string;
      subtitle?: string;
    };

export interface Destination {
  id: string;
  slug: string;
  name: string;
  region: LombokRegion;
  locationLabel: LocalizedText;
  category: DestinationCategory;
  coordinates: [number, number]; // [lat, lng]
  rating: number;
  featured?: boolean;
  shortDesc: LocalizedText;
  fullDesc: LocalizedText;
  uniqueness: LocalizedText[];
  activities: LocalizedText[];
  bestTime: LocalizedText;
  duration: LocalizedText;
  accessInfo: LocalizedText;
  tips: LocalizedText[];
  coverMedia: MediaVariant;
  galleryMedia: { media: MediaVariant; caption: LocalizedText }[];
}

export type CulinaryCategory =
  | 'Hidangan Utama'
  | 'Sate & Bakar'
  | 'Sambal & Sayur'
  | 'Kue & Tradisional';

export type SpiceLevel = 1 | 2 | 3; // 1: Mild, 2: Medium, 3: Fiery

export interface CulinaryItem {
  id: string;
  name: string;
  category: CulinaryCategory;
  origin: string;
  spiceLevel: SpiceLevel;
  description: LocalizedText;
  recommendedPlaces: { name: string; area: string; coordinates: [number, number] }[];
  media: MediaVariant;
  pairingNote: LocalizedText;
}

export type ActivityDifficulty = 'Santai' | 'Menengah' | 'Menantang';

export interface ActivityItem {
  id: string;
  title: LocalizedText;
  difficulty: ActivityDifficulty;
  locations: string[];
  duration: LocalizedText;
  bestSeason: LocalizedText;
  description: LocalizedText;
  tips: LocalizedText[];
  media: MediaVariant;
  relatedDestinationSlug: string;
}

export interface CultureTopic {
  id: string;
  number: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  summary: LocalizedText;
  story: LocalizedText[];
  highlights: LocalizedText[];
  location: string;
  media: MediaVariant;
}

export type GalleryCategory =
  | 'Beaches'
  | 'Mountains'
  | 'Culture'
  | 'Sunset'
  | 'Adventure'
  | 'Local Life';

export interface GalleryItem {
  id: string;
  title: LocalizedText;
  location: string;
  category: GalleryCategory;
  aspect: 'tall' | 'wide' | 'square';
  caption: LocalizedText;
  photographerNote: string;
  media: MediaVariant;
  destinationSlug?: string;
}
