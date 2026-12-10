const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`;

export const MEDIA = {
  // Hero & Brand Editorial (Real Local Property Assets)
  heroResortTwilight: "/images/hotels/trinantara-resort-and-spa/hero.jpg",
  grandHotelReflection: "/images/hotels/nimantran-hotels-and-suites/hero.jpg",
  boutiquePoolCourtyard: "/images/hotels/rajasthali-resort-and-spa/story.jpg",
  tropicalVillaPool: "/images/hotels/trinantara-resort-and-spa/gallery-1.jpg",
  infinityPoolSky: "/images/hotels/brahma-niwas-hotel/hero.jpg",
  sunsetResortPool: "/images/hotels/hotel-holy-vivasa/hero.jpg",
  poolsideLoungers: "/images/hotels/the-hridayesh-wilderness-resort/gallery-2.jpg",

  // Suites, Rooms & Architectural Estates
  suiteTimberWarm: "/images/hotels/kailasha-himalayan-village-resort/room-2.jpg",
  suiteClassicKing: "/images/hotels/royal-pine-resort/room-1.jpg",
  suiteStoneWood: "/images/hotels/hotel-holy-vivasa/room-1.jpg",
  suiteBalconyView: "/images/hotels/paati-fort-estate-resort/room-2.jpg",
  suiteReflectionPool: "/images/hotels/rajasthali-resort-and-spa/room-3.jpg",
  suiteEstateInterior: "/images/hotels/bhairavgarh-palace-resort/room-2.jpg",
  architecturalVilla: "/images/hotels/the-hridayesh-wilderness-resort/hero.jpg",
  estateLawnFacade: "/images/hotels/paati-fort-estate-resort/hero.jpg",
  contemporaryEstate: "/images/hotels/royal-pine-resort/hero.jpg",

  // Lobbies & Gardens
  boutiqueLobby: "/images/hotels/nimantran-hotels-and-suites/hero.jpg",
  marbleLobbyLounge: "/images/hotels/nimantran-hotels-and-suites/story.jpg",
  modernHotelLounge: "/images/hotels/royal-pine-resort/story.jpg",
  courtyardGarden: "/images/hotels/paati-fort-estate-resort/gallery-3.jpg",
  botanicalGarden: "/images/hotels/kailasha-himalayan-village-resort/gallery-2.jpg",

  // Indian Destinations & Landscapes
  udaipurPalace: "/images/hotels/bhairavgarh-palace-resort/hero.jpg",
  udaipurHeritageView: "/images/hotels/brahma-niwas-hotel/room-2.jpg",
  jaipurFort: "/images/hotels/rajasthali-resort-and-spa/hero.jpg",
  rajasthanRoyalArch: "/images/hotels/rajasthali-resort-and-spa/gallery-4.jpg",
  marblePalaceGardens: "/images/hotels/rajasthali-resort-and-spa/gallery-1.jpg",
  himalayanPeaks: "/images/hotels/kailasha-himalayan-village-resort/hero.jpg",
  mistyForestCanopy: "/images/hotels/the-hridayesh-wilderness-resort/story.jpg",
  corbettSafariWilderness: "/images/hotels/paati-fort-estate-resort/gallery-2.jpg",
  mountainChalet: "/images/hotels/kailasha-himalayan-village-resort/room-1.jpg",
  hillsideCottage: "/images/hotels/royal-pine-resort/gallery-1.jpg",
  pineSanctuary: "/images/hotels/royal-pine-resort/hero.jpg",
  rishikeshRiverfront: "/images/hotels/hotel-holy-vivasa/hero.jpg",
  riverYogaCalm: "/images/hotels/moha-resort/hero.jpg",
  himalayanRiverValley: "/images/hotels/paati-fort-estate-resort/gallery-4.jpg",
  horizonRoadJourney: "/images/hotels/paati-fort-estate-resort/story.jpg",

  // Wellness, Dining, Weddings & Corporate
  spaBotanicalStones: "/images/hotels/rajasthali-resort-and-spa/gallery-5.jpg",
  fineDiningGreen: "/images/hotels/trinantara-resort-and-spa/gallery-2.jpg",
  upscaleEveningDining: "/images/hotels/brahma-niwas-hotel/story.jpg",
  weddingBanquet: "/images/hotels/trinantara-resort-and-spa/gallery-3.jpg",
  grandCelebrationLawn: "/images/hotels/bhairavgarh-palace-resort/gallery-3.jpg",
  executiveConference: "/images/hotels/hotel-holy-vivasa/gallery-2.jpg",
  corporateRetreatHall: "/images/hotels/the-hridayesh-wilderness-resort/gallery-3.jpg",
  conventionBanquet: "/images/hotels/the-hridayesh-wilderness-resort/gallery-1.jpg",
} as const;

export const UPCOMING_MEDIA = {
  coastalPoolVilla: u("photo-1582719508461-905c673771fd", 1600),
  delhiUrbanLobby: u("photo-1758193783649-13371d7fb8dd", 1600),
  contemporaryVilla: u("photo-1600585154340-be6161a56a0c", 1600),
  heritageArchway: u("photo-1623492701902-47dc207df5dc", 1600),
  mistyValleyForest: u("photo-1470115636492-6d2b56f9146d", 1800),
  pineRetreat: u("photo-1505659645613-28348af82dd6", 1600),
  hillsideCottage: u("photo-1504261025028-554905831f45", 1600),
  safariLandscape: u("photo-1771922365762-1b0a5adbe7d1", 1600),
  palaceGardens: u("photo-1564507592333-c60657eea523", 1600),
  gardenCourtyard: u("photo-1766802981859-2d21c8c83a40", 1600),
  heritageFort: u("photo-1627894483216-2138af692e32", 1800),
} as const;
