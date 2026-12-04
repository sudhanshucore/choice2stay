export type GlyphSymbol = "✧" | "◈" | "☼" | "✦" | "◇" | "⌂";

export interface EditorialFaq {
  question: string;
  answer: string;
}

export interface RoomCategory {
  id: string;
  index: string;
  name: string;
  size: string;
  occupancy: string;
  bedding: string;
  view: string;
  startingRate: string;
  description: string;
  highlights: string[];
  image: string;
}

export interface AmenityHighlight {
  glyph: GlyphSymbol;
  label: string;
  detail: string;
}

export interface HotelDining {
  venueName: string;
  cuisine: string;
  atmosphere: string;
  timings: string;
  signatureNote: string;
}

export interface HotelEvents {
  suitableForWeddings: boolean;
  suitableForCorporate: boolean;
  maxCapacity: string;
  lawnAndHallSummary: string;
}

export interface GalleryPhoto {
  src: string;
  alt: string;
  caption: string;
  category: string;
}

export interface Hotel {
  slug: string;
  locationSlug: string;
  locationName: string;
  index: string;
  name: string;
  tagline: string;
  shortHighlight: string;
  heroImage: string;
  storyImage: string;
  storyHeadline: string;
  storyHeadlineAccent: string;
  storyParagraphs: string[];
  address: string;
  phone: string;
  email: string;
  checkIn: string;
  checkOut: string;
  startingTariff: string;
  amenityGlyphs: AmenityHighlight[];
  amenitiesList: string[];
  rooms: RoomCategory[];
  dining: HotelDining;
  events: HotelEvents;
  gallery: GalleryPhoto[];
  faqs: EditorialFaq[];
}

export interface LocationExperience {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
}

export interface ActiveLocation {
  slug: string;
  index: string;
  name: string;
  region: string;
  eyebrow: string;
  tagline: string;
  heroImage: string;
  editorialImage: string;
  headline: string;
  headlineAccent: string;
  intro: string;
  editorialNarrative: string;
  bestTimeToVisit: string;
  nearestTransit: string;
  highlights: { glyph: GlyphSymbol; title: string; note: string }[];
  experiences: LocationExperience[];
  gallery: GalleryPhoto[];
  faqs: EditorialFaq[];
}

export interface UpcomingDestination {
  slug: string;
  index: string;
  name: string;
  state: string;
  category: string;
  expectedLaunch: string;
  concept: string;
  plannedOfferings: string[];
  previewImage: string;
}
