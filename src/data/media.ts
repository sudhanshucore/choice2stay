const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`;

export const MEDIA = {
  // Hero & Brand Editorial
  heroResortTwilight: u("photo-1566073771259-6a8506099945", 2000),
  grandHotelReflection: u("photo-1542314831-068cd1dbfeeb", 1800),
  boutiquePoolCourtyard: u("photo-1571896349842-33c89424de2d", 1600),
  tropicalVillaPool: u("photo-1582719508461-905c673771fd", 1600),
  infinityPoolSky: u("photo-1737352828988-4fa14c9bdd23", 1600),
  sunsetResortPool: u("photo-1721617864119-611e4544ff07", 1600),
  poolsideLoungers: u("photo-1711114377724-229012aba9fc", 1600),

  // Suites, Rooms & Architectural Estates
  suiteTimberWarm: u("photo-1618773928121-c32242e63f39", 1600),
  suiteClassicKing: u("photo-1590490360182-c33d57733427", 1600),
  suiteStoneWood: u("photo-1578683010236-d716f9a3f461", 1600),
  suiteBalconyView: u("photo-1596394516093-501ba68a0ba6", 1600),
  suiteReflectionPool: u("photo-1777180249046-abf7d640e0d9", 1600),
  suiteEstateInterior: u("photo-1590175873438-c55c72f73f33", 1600),
  architecturalVilla: u("photo-1512917774080-9991f1c4c750", 1600),
  estateLawnFacade: u("photo-1600596542815-ffad4c1539a9", 1600),
  contemporaryEstate: u("photo-1600585154340-be6161a56a0c", 1600),

  // Lobbies & Gardens
  boutiqueLobby: u("photo-1758193783649-13371d7fb8dd", 1600),
  marbleLobbyLounge: u("photo-1759038086403-c607d67bb245", 1600),
  modernHotelLounge: u("photo-1776361984994-089a9df800f6", 1600),
  courtyardGarden: u("photo-1766802981859-2d21c8c83a40", 1600),
  botanicalGarden: u("photo-1760261799672-2469a6c4c6f3", 1600),

  // Indian Destinations & Landscapes
  udaipurPalace: u("photo-1695956353120-54ce5e91632b", 1800),
  udaipurHeritageView: u("photo-1619796696652-a29a854f21a0", 1600),
  jaipurFort: u("photo-1627894483216-2138af692e32", 1800),
  rajasthanRoyalArch: u("photo-1623492701902-47dc207df5dc", 1600),
  marblePalaceGardens: u("photo-1564507592333-c60657eea523", 1600),
  himalayanPeaks: u("photo-1626621341517-bbf3d9990a23", 1800),
  mistyForestCanopy: u("photo-1470115636492-6d2b56f9146d", 1800),
  corbettSafariWilderness: u("photo-1771922365762-1b0a5adbe7d1", 1600),
  mountainChalet: u("photo-1519197924294-4ba991a11128", 1600),
  hillsideCottage: u("photo-1504261025028-554905831f45", 1600),
  pineSanctuary: u("photo-1505659645613-28348af82dd6", 1600),
  rishikeshRiverfront: u("photo-1690150325062-575cd92d1b0e", 1800),
  riverYogaCalm: u("photo-1653006458813-8e102abf3b46", 1600),
  himalayanRiverValley: u("photo-1653392083932-d5e9e7d2ccd1", 1600),
  horizonRoadJourney: u("photo-1500530855697-b586d89ba3ee", 1600),

  // Wellness, Dining, Weddings & Corporate
  spaBotanicalStones: u("photo-1540555700478-4be289fbecef", 1600),
  fineDiningGreen: u("photo-1785960862235-ec47243e0a94", 1600),
  upscaleEveningDining: u("photo-1750943031775-f18a5dba24c3", 1600),
  weddingBanquet: u("photo-1773745060497-4cc1df774c72", 1800),
  grandCelebrationLawn: u("photo-1724855946369-9b4612c40fc2", 1600),
  executiveConference: u("photo-1750768145652-7e2671542442", 1600),
  corporateRetreatHall: u("photo-1746739802530-b490abdfc8e6", 1600),
  conventionBanquet: u("photo-1733244738988-70b1f4b96c37", 1600),
} as const;
