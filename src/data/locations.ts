import { ActiveLocation, UpcomingDestination } from "@/types/hospitality";
import { MEDIA, UPCOMING_MEDIA } from "./media";

export const ACTIVE_LOCATIONS: ActiveLocation[] = [
  {
    slug: "noida",
    index: "01",
    name: "Noida",
    region: "National Capital Region · Uttar Pradesh",
    eyebrow: "CHOICE2STAYHOTELS · NOIDA",
    tagline: "Refined urban calm for executive stays and celebratory evenings.",
    heroImage: MEDIA.grandHotelReflection,
    editorialImage: MEDIA.marbleLobbyLounge,
    headline: "Quiet refinement at the",
    headlineAccent: "city's edge.",
    intro:
      "Designed for discerning business travellers, diplomatic guests, and intimate city celebrations seeking serene interiors away from urban rush.",
    editorialNarrative:
      "Minutes from corporate corridors yet worlds apart in pace, our Noida address pairs sunlit architectural lounges with tailored hospitality, bespoke banqueting, and restful suites.",
    bestTimeToVisit: "October to March (Pleasant winter evenings & outdoor terrace season); Year-round corporate hub",
    nearestTransit: "Indira Gandhi International Airport (55 mins) · Noida Expressway & Metro Corridor (10 mins)",
    highlights: [
      {
        glyph: "◈",
        title: "Executive Calm",
        note: "Sound-insulated suites, high-speed fibre connectivity, and private boardroom lounges.",
      },
      {
        glyph: "✦",
        title: "Banquet Grandeur",
        note: "Pillarless celebration halls and landscaped lawns for intimate weddings and galas.",
      },
      {
        glyph: "☼",
        title: "Curated Dining",
        note: "Slow-crafted North Indian heirloom cuisine alongside global café plates.",
      },
    ],
    experiences: [
      {
        index: "01",
        title: "Executive Lounge Evenings",
        subtitle: "Unwind in amber-lit poise.",
        description:
          "Artisanal teas, single-origin pours, and quiet reading corners designed for post-boardroom decompression.",
        image: "/images/hotels/nimantran-hotels-and-suites/gallery-4.jpg",
      },
      {
        index: "02",
        title: "Private Soirees & Galas",
        subtitle: "Celebrations tailored to detail.",
        description:
          "Custom floral tablescapes, chef-led tasting menus, and seamless valet hospitality for milestone gatherings.",
        image: "/images/hotels/nimantran-hotels-and-suites/story.jpg",
      },
    ],
    gallery: [
      {
        src: "/images/hotels/nimantran-hotels-and-suites/hero.jpg",
        alt: "Illuminated arrival desk and lobby at Nimantran Hotels & Suites in Noida",
        caption: "Arrival reception · Noida",
        category: "Noida",
      },
      {
        src: "/images/hotels/nimantran-hotels-and-suites/story.jpg",
        alt: "Velvet lounge seating at Nimantran Hotels & Suites",
        caption: "The arrival salon · Noida",
        category: "Noida",
      },
      {
        src: "/images/hotels/nimantran-hotels-and-suites/room-1.jpg",
        alt: "Executive timber-accented suite in Noida",
        caption: "Executive timber suite · Noida",
        category: "Noida",
      },
      {
        src: "/images/hotels/nimantran-hotels-and-suites/gallery-1.jpg",
        alt: "Private pool-facing sit-out balcony in Noida",
        caption: "Poolside balcony terrace · Noida",
        category: "Noida",
      },
    ],
    faqs: [
      {
        question: "How close is Nimantran Hotels & Suites to Noida's business parks?",
        answer:
          "Our Noida sanctuary is positioned within 10 to 20 minutes of major IT corridors, expressways, and exhibition venues while preserving residential stillness.",
      },
      {
        question: "Does the Noida property host corporate conferences and intimate weddings?",
        answer:
          "Yes. Nimantran Hotels & Suites offers modular boardrooms, a pillarless banquet hall, and curated hospitality packages for both corporate offsites and wedding receptions.",
      },
      {
        question: "Are airport transfers available from New Delhi?",
        answer:
          "Private chauffeur-driven sedans and luxury SUVs can be arranged directly through our 24-hour concierge desk from Indira Gandhi International Airport and New Delhi Railway Station.",
      },
    ],
  },
  {
    slug: "jim-corbett",
    index: "02",
    name: "Jim Corbett",
    region: "Kumaon Foothills · Uttarakhand",
    eyebrow: "CHOICE2STAYHOTELS · JIM CORBETT",
    tagline: "Three distinct wilderness sanctuaries amidst sal forests and river valleys.",
    heroImage: MEDIA.heroResortTwilight,
    editorialImage: MEDIA.mistyForestCanopy,
    headline: "Stay in the moment.",
    headlineAccent: "Stay in the wild.",
    intro:
      "From poolside garden cottages near Kaladhungi to expansive riverfront wilderness estates and historic ridge-top forts, discover Jim Corbett at your own unhurried rhythm.",
    editorialNarrative:
      "Where morning mist drifts over mango orchards and calls of the barking deer echo along the Kosi valley, Choice2stayhotels curates three singular addresses tailored for safari seekers, families, and grand destination weddings.",
    bestTimeToVisit: "November to June (Prime Corbett safari zones open; crisp winter mornings & warm poolside afternoons)",
    nearestTransit: "Ramnagar Railway Station (15–35 mins) · Pantnagar Airport (85 mins) · Delhi NCR Drive (4.5–5.5 hrs)",
    highlights: [
      {
        glyph: "✧",
        title: "Three Iconic Estates",
        note: "Choose between garden cottages, riverside wilderness lodges, or ridge-top heritage architecture.",
      },
      {
        glyph: "☼",
        title: "Guided Safari Desk",
        note: "Naturalist-led jeep safaris across Dhikala, Bijrani, Jhirna, and Sitabani buffer zones.",
      },
      {
        glyph: "⌂",
        title: "Destination Celebrations",
        note: "Lush orchard lawns and poolside pavilions welcoming 150 to 450 wedding guests.",
      },
    ],
    experiences: [
      {
        index: "01",
        title: "Dawn Jungle Safaris",
        subtitle: "Into the heart of sal country.",
        description:
          "Open-gypsy morning drives accompanied by seasoned naturalists, packed breakfast hampers, and binoculars.",
        image: MEDIA.corbettSafariWilderness,
      },
      {
        index: "02",
        title: "Poolside & Orchard Afternoons",
        subtitle: "Slow hours beneath dappled shade.",
        description:
          "Unhurried sun-lounger afternoons, private plunge pools, and lantern-lit garden dinners under starry Himalayan skies.",
        image: MEDIA.sunsetResortPool,
      },
      {
        index: "03",
        title: "Kumaoni Hearth & Dining",
        subtitle: "Shared tables, enduring warmth.",
        description:
          "Regional Himalayan flavors prepared over slow embers alongside classic Indian and global comfort plates.",
        image: MEDIA.fineDiningGreen,
      },
    ],
    gallery: [
      {
        src: MEDIA.heroResortTwilight,
        alt: "Illuminated swimming pool and resort gardens at twilight in Jim Corbett",
        caption: "Poolside twilight · Trinantara Resort & Spa",
        category: "Jim Corbett",
      },
      {
        src: MEDIA.mistyForestCanopy,
        alt: "Misty sal forest canopy near Jim Corbett National Park",
        caption: "Morning forest canopy · Jim Corbett",
        category: "Jim Corbett",
      },
      {
        src: MEDIA.corbettSafariWilderness,
        alt: "Wilderness landscape in Jim Corbett",
        caption: "Buffer zone trail · Jim Corbett",
        category: "Jim Corbett",
      },
      {
        src: MEDIA.architecturalVilla,
        alt: "Luxury garden villa and lawn",
        caption: "Wilderness villa lawns · Jim Corbett",
        category: "Jim Corbett",
      },
    ],
    faqs: [
      {
        question: "Which Choice2stayhotels properties are located in Jim Corbett?",
        answer:
          "Choice2stayhotels curates three distinctive sanctuaries in the Corbett region: Trinantara Resort & Spa (Kaladhungi/Ramnagar), The Hridayesh Wilderness Resort (Dhikuli), and Paati Fort Estate Resort (panoramic hillside estate).",
      },
      {
        question: "Can the resorts arrange official Jim Corbett safari permits?",
        answer:
          "Our dedicated safari concierge assists guests with advance permit bookings, gypsy transfers, and seasoned local naturalists upon confirmation of stay dates and government IDs.",
      },
      {
        question: "Which property is best suited for a large destination wedding?",
        answer:
          "Both Trinantara Resort & Spa and The Hridayesh Wilderness Resort feature sprawling manicured lawns, expansive room inventories, and dedicated wedding planners for multi-day celebrations.",
      },
    ],
  },
  {
    slug: "rishikesh",
    index: "03",
    name: "Rishikesh",
    region: "Garhwal Foothills · Uttarakhand",
    eyebrow: "CHOICE2STAYHOTELS · RISHIKESH",
    tagline: "Sacred stillness where emerald river currents meet Himalayan foothills.",
    heroImage: MEDIA.rishikeshRiverfront,
    editorialImage: MEDIA.riverYogaCalm,
    headline: "Breathe beside the",
    headlineAccent: "sacred current.",
    intro:
      "Serene riverside retreats and orchard sanctuaries crafted for restorative yoga, meditative solitude, and refined family escapes in Rishikesh.",
    editorialNarrative:
      "Awaken to temple chimes carried on cool mountain air and evenings glowing beside sacred waters. Whether you seek holistic wellness or serene riverfront comfort, our two Rishikesh properties honor quiet mindfulness.",
    bestTimeToVisit: "September to May (Crisp foothills air, serene river walks, and clear Himalayan starlight)",
    nearestTransit: "Jolly Grant Airport, Dehradun (35 mins) · Haridwar Railway Junction (40 mins)",
    highlights: [
      {
        glyph: "✧",
        title: "Mindful Wellness",
        note: "Sunrise hatha yoga decks, Ayurvedic consultations, and sound-healing evenings.",
      },
      {
        glyph: "◈",
        title: "Sattvic & Global Kitchens",
        note: "Farm-harvested vegetarian menus, herbal infusions, and serene al-fresco dining.",
      },
      {
        glyph: "◇",
        title: "Spiritual Immersion",
        note: "Curated private transfers to evening Ganga Aarti and heritage forest trails.",
      },
    ],
    experiences: [
      {
        index: "01",
        title: "Dawn Yoga & Breathwork",
        subtitle: "Guided stillness in open pavilions.",
        description:
          "Morning sessions led by classical practitioners overlooking wooded valleys and mountain streams.",
        image: MEDIA.riverYogaCalm,
      },
      {
        index: "02",
        title: "Sacred River Trails",
        subtitle: "Walks along stone ghats and forest bends.",
        description:
          "Curated sunset excursions for Ganga Aarti, quiet river contemplation, and spiritual storytelling.",
        image: MEDIA.himalayanRiverValley,
      },
    ],
    gallery: [
      {
        src: MEDIA.rishikeshRiverfront,
        alt: "Rooftop infinity pool overlooking Rishikesh hills at twilight",
        caption: "Rooftop horizon · Hotel Holy Vivasa",
        category: "Rishikesh",
      },
      {
        src: MEDIA.riverYogaCalm,
        alt: "Twilight riverside promenade at Moha Resort in Rishikesh",
        caption: "Evening riverfront promenade · Moha Resort",
        category: "Rishikesh",
      },
      {
        src: "/images/hotels/hotel-holy-vivasa/story.jpg",
        alt: "Glass-canopy rooftop Skybar lounge in Rishikesh",
        caption: "Conservatory Skybar lounge · Rishikesh",
        category: "Rishikesh",
      },
      {
        src: "/images/hotels/hotel-holy-vivasa/room-1.jpg",
        alt: "Warm contemporary sanctuary suite at Hotel Holy Vivasa",
        caption: "Sanctuary suite · Rishikesh",
        category: "Rishikesh",
      },
    ],
    faqs: [
      {
        question: "What is the difference between Hotel Holy Vivasa and Moha Resort?",
        answer:
          "Hotel Holy Vivasa sits near the sacred Tapovan & river belt with refined contemporary hospitality, wellness dining, and easy ghat access; Moha Resort offers a secluded boutique sanctuary framed by green foothills and tranquil courtyard gardens.",
      },
      {
        question: "Do both properties offer wellness and yoga experiences?",
        answer:
          "Yes. Guests can book daily morning yoga, private meditation guidance, and Ayurvedic spa rituals at both Rishikesh hotels.",
      },
      {
        question: "Can private wellness retreats or small weddings be hosted in Rishikesh?",
        answer:
          "Certainly. Both properties host serene intimate weddings, spiritual retreats, and leadership wellness offsites.",
      },
    ],
  },
  {
    slug: "kasauli",
    index: "04",
    name: "Kasauli",
    region: "Solan Hills · Himachal Pradesh",
    eyebrow: "CHOICE2STAYHOTELS · KASAULI",
    tagline: "Colonial charm and misty pine ridges high above the plains.",
    heroImage: MEDIA.pineSanctuary,
    editorialImage: MEDIA.hillsideCottage,
    headline: "Above the clouds,",
    headlineAccent: "among old pines.",
    intro:
      "A tranquil mountain sanctuary where cedar-scented verandas, crackling hearths, and sweeping valley sunsets invite you to linger.",
    editorialNarrative:
      "Perched gently amidst timeless chir pine groves, Kasauli retains the unhurried grace of an old mountain cantonment. Our Royal Pine Resort pairs heritage warmth with modern cottage luxury.",
    bestTimeToVisit: "March to June (Cool pine breezes) & September to January (Clear valley views & cozy winter hearths)",
    nearestTransit: "Chandigarh Airport & Railway Station (90 mins scenic drive) · Kalka Heritage Railhead (55 mins)",
    highlights: [
      {
        glyph: "✦",
        title: "Pine-Canopy Verandas",
        note: "Every room and cottage opens onto valley mists and singing woodland trails.",
      },
      {
        glyph: "☼",
        title: "Fireside Gatherings",
        note: "Evening bonfires, spiced mountain chai, and acoustic guitar under crisp stars.",
      },
      {
        glyph: "⌂",
        title: "Heritage Walks",
        note: "Guided strolls along Gilbert Trail, Sunset Point, and colonial stone chapels.",
      },
    ],
    experiences: [
      {
        index: "01",
        title: "Deodar Forest Walks",
        subtitle: "Follow mist along ancient bridle paths.",
        description:
          "Guided morning walks through silent pine groves, spotting Himalayan bulbuls and wildflowers.",
        image: "/images/hotels/royal-pine-resort/story.jpg",
      },
      {
        index: "02",
        title: "Veranda High Tea",
        subtitle: "Warm scones and Kangra first-flush.",
        description:
          "Afternoon tea trays served on timber decks while valley clouds drift past eye level.",
        image: "/images/hotels/royal-pine-resort/gallery-1.jpg",
      },
    ],
    gallery: [
      {
        src: "/images/hotels/royal-pine-resort/hero.jpg",
        alt: "Royal Pine Resort illuminated on hillside pine slopes at twilight in Kasauli",
        caption: "Cedar hillside glow · Kasauli",
        category: "Kasauli",
      },
      {
        src: "/images/hotels/royal-pine-resort/story.jpg",
        alt: "Sunlit pine-forest glass conservatory lounge at Royal Pine Resort",
        caption: "Glass conservatory lounge · Royal Pine Resort",
        category: "Kasauli",
      },
      {
        src: "/images/hotels/royal-pine-resort/room-1.jpg",
        alt: "Pinewood deluxe twin room opening onto misty Kasauli valley balcony",
        caption: "Pine view bedroom · Kasauli",
        category: "Kasauli",
      },
    ],
    faqs: [
      {
        question: "How far is Kasauli from Chandigarh and Delhi?",
        answer:
          "Royal Pine Resort is approximately 90 minutes uphill from Chandigarh Airport and around 5.5 hours by road from Delhi NCR via the Himalayan Expressway.",
      },
      {
        question: "Is Royal Pine Resort suitable for winter stays and family weekends?",
        answer:
          "Yes, suites feature heated comforts, warm timber finishes, indoor recreation, and evening bonfires ideal for crisp Himalayan winters and summer family getaways alike.",
      },
    ],
  },
  {
    slug: "kasol",
    index: "05",
    name: "Kasol",
    region: "Parvati Valley · Himachal Pradesh",
    eyebrow: "CHOICE2STAYHOTELS · KASOL",
    tagline: "Elevated alpine village hospitality beside rushing snowmelt streams.",
    heroImage: MEDIA.himalayanPeaks,
    editorialImage: MEDIA.mountainChalet,
    headline: "Where snow peaks",
    headlineAccent: "whisper stillness.",
    intro:
      "Handcrafted timber chalets and panoramic valley suites nestled deep within the emerald folds of Himachal's Parvati Valley.",
    editorialNarrative:
      "Surrounded by snow-dusted ridges and glacial waters, Kailasha Himalayan Village Resort reimagines mountain lodging with artisanal stonework, organic Himachali warmth, and soulful solitude.",
    bestTimeToVisit: "March to June & September to December (Wildflower springs, golden autumn forests, and winter snowfalls)",
    nearestTransit: "Bhuntar Kullu Airport (50 mins) · Chandigarh Drive (6.5 hrs)",
    highlights: [
      {
        glyph: "◇",
        title: "Cedar Chalet Living",
        note: "Locally crafted deodar wood interiors designed to hold gentle mountain warmth.",
      },
      {
        glyph: "✧",
        title: "Parvati Riverfront",
        note: "Wake to crisp mountain air and the steady cadence of glacial valley waters.",
      },
      {
        glyph: "☼",
        title: "Alpine Excursions",
        note: "Curated treks to Chalal, Tosh orchards, and hidden mountain hot springs.",
      },
    ],
    experiences: [
      {
        index: "01",
        title: "Parvati Valley Trails",
        subtitle: "Footpaths into pine and snowline.",
        description:
          "Curated half-day hikes to nearby mountain hamlets with artisanal picnic baskets.",
        image: MEDIA.himalayanPeaks,
      },
      {
        index: "02",
        title: "Himalayan Hearth & Siddu",
        subtitle: "Warm wood-fired valley cuisine.",
        description:
          "Locally sourced trout, wild mountain herbs, and comforting winter stews beside the hearth.",
        image: MEDIA.mountainChalet,
      },
    ],
    gallery: [
      {
        src: "/images/hotels/kailasha-himalayan-village-resort/hero.jpg",
        alt: "Elevated stone and cedar towers at Kailasha Himalayan Village Resort near Kasol",
        caption: "Deodar forest cottages · Kasol",
        category: "Kasol",
      },
      {
        src: "/images/hotels/kailasha-himalayan-village-resort/room-1.jpg",
        alt: "Kathkuniya deodar timber cottage tucked against Parvati peaks",
        caption: "Cedar village chalets · Kailasha",
        category: "Kasol",
      },
      {
        src: "/images/hotels/kailasha-himalayan-village-resort/gallery-4.jpg",
        alt: "Treetop panoramic cottage estate in Parvati valley",
        caption: "Parvati pine valley panorama · Kasol",
        category: "Kasol",
      },
    ],
    faqs: [
      {
        question: "Can families and remote creative teams stay comfortably in Kasol?",
        answer:
          "Yes. Kailasha Himalayan Village Resort combines secluded mountain beauty with dependable high-speed Wi-Fi, backup power, heated rooms, and attentive concierge support.",
      },
      {
        question: "What is the closest airport to Kailasha Himalayan Village Resort?",
        answer:
          "Kullu-Manali Airport at Bhuntar is approximately 50 minutes away, with private mountain transfers available on request.",
      },
    ],
  },
  {
    slug: "udaipur",
    index: "06",
    name: "Udaipur",
    region: "Mewar Lakes & Aravallis · Rajasthan",
    eyebrow: "CHOICE2STAYHOTELS · UDAIPUR",
    tagline: "Palatial Mewari architecture overlooking shimmering lakes and Aravalli ridges.",
    heroImage: MEDIA.udaipurPalace,
    editorialImage: MEDIA.udaipurHeritageView,
    headline: "Royal silhouettes on",
    headlineAccent: "eternal waters.",
    intro:
      "Two distinct expressions of Mewari grace — an elevated hilltop palace resort and an intimate heritage courtyard hotel near Udaipur's iconic lakes.",
    editorialNarrative:
      "In the City of Lakes, carved sandstone jharokhas reflect sunset gold across tranquil waters. Our Udaipur portfolio captures both royal celebration grandeur and soulful lakeside serenity.",
    bestTimeToVisit: "September to March (Golden festive winters, heritage palace courtyards, and pleasant lake cruises)",
    nearestTransit: "Maharana Pratap Airport, Udaipur (35–45 mins) · Udaipur City Railway Station (20 mins)",
    highlights: [
      {
        glyph: "✦",
        title: "Palatial Architecture",
        note: "Hand-carved arches, sandstone terraces, and Mewari dome silhouettes.",
      },
      {
        glyph: "◈",
        title: "Destination Weddings",
        note: "Royal baraat processions, courtyard sangeets, and regal banquet terraces.",
      },
      {
        glyph: "✧",
        title: "Lakeside & Hilltop Views",
        note: "Choose between Aravalli panoramic vistas or serene lakeside proximity.",
      },
    ],
    experiences: [
      {
        index: "01",
        title: "Sunset Terrace Dining",
        subtitle: "Lantern light above the Aravallis.",
        description:
          "Royal Mewari thalis, heritage folk melodies, and candlelit rooftop views over Udaipur.",
        image: MEDIA.udaipurHeritageView,
      },
      {
        index: "02",
        title: "Palace Courtyard Celebrations",
        subtitle: "Timeless backdrops for milestone vows.",
        description:
          "Choreographed royal hospitality, flower-strewn courtyards, and tailored bridal suites.",
        image: MEDIA.grandCelebrationLawn,
      },
    ],
    gallery: [
      {
        src: "/images/hotels/bhairavgarh-palace-resort/hero.jpg",
        alt: "Bhairavgarh Palace Resort sandstone facade illuminated at dusk in Udaipur",
        caption: "Mewari twilight · Udaipur",
        category: "Udaipur",
      },
      {
        src: "/images/hotels/brahma-niwas-hotel/room-2.jpg",
        alt: "Lake Pichola arched window view at Brahma Niwas Hotel",
        caption: "Lake Pichola horizon · Udaipur",
        category: "Udaipur",
      },
      {
        src: "/images/hotels/bhairavgarh-palace-resort/room-1.jpg",
        alt: "Carved Mewari jharokha window suite overlooking Aravalli hills",
        caption: "Jharokha hill suite · Udaipur",
        category: "Udaipur",
      },
      {
        src: "/images/hotels/brahma-niwas-hotel/hero.jpg",
        alt: "Twilight rooftop infinity pool overlooking Udaipur lake",
        caption: "Lakeside infinity pool · Udaipur",
        category: "Udaipur",
      },
    ],
    faqs: [
      {
        question: "How do Bhairavgarh Palace Resort and Brahma Niwas Hotel complement each other?",
        answer:
          "Bhairavgarh Palace Resort commands dramatic elevated Aravalli hilltop panoramas ideal for grand weddings and royal resort retreats, while Brahma Niwas Hotel offers intimate boutique proximity to Udaipur's lakes and old city charms.",
      },
      {
        question: "Do your Udaipur properties handle full-buyout destination weddings?",
        answer:
          "Yes. Both Bhairavgarh Palace Resort and Brahma Niwas Hotel offer curated full-property buyouts and multi-venue event curation.",
      },
    ],
  },
  {
    slug: "kukas-jaipur",
    index: "07",
    name: "Kukas - Jaipur",
    region: "Aravalli Corridor · Rajasthan",
    eyebrow: "CHOICE2STAYHOTELS · KUKAS - JAIPUR",
    tagline: "Sovereign Rajasthani luxury framed by the dramatic amber ridges of Kukas.",
    heroImage: MEDIA.jaipurFort,
    editorialImage: MEDIA.marblePalaceGardens,
    headline: "Regal stillness along",
    headlineAccent: "the Aravalli ridge.",
    intro:
      "Set along Jaipur's coveted heritage corridor near Amber Fort, Rajasthali Resort & Spa unites royal tented villas, grand courtyards, and Ayurvedic sanctuary rituals.",
    editorialNarrative:
      "Just beyond the bustling pink walls of Jaipur lies Kukas — a valley of ancient stone hills, royal hunting lodges, and rose-scented gardens where celebrations unfold on a cinematic scale.",
    bestTimeToVisit: "October to March (Regal winter sun, desert starlight dinners, and grand wedding season)",
    nearestTransit: "Jaipur International Airport (45 mins) · Amber Fort (12 mins) · Delhi NCR Drive (4 hrs via Expressway)",
    highlights: [
      {
        glyph: "◈",
        title: "Royal Tented Villas",
        note: "Canopy-draped luxury tents and palace suites with private garden courtyards.",
      },
      {
        glyph: "✦",
        title: "Grand Wedding Estate",
        note: "Manicured ceremonial lawns accommodating sweeping royal weddings and galas.",
      },
      {
        glyph: "☼",
        title: "Holistic Spa Pavilion",
        note: "Traditional Rajasthani ubtan rituals, herbal steam chambers, and sunlit pools.",
      },
    ],
    experiences: [
      {
        index: "01",
        title: "Royal Courtyard Evenings",
        subtitle: "Folk melodies and flame torches.",
        description:
          "Mashaal-lit sandstone courtyards with live Manganiyar ensembles and royal Rajasthani tasting menus.",
        image: MEDIA.marblePalaceGardens,
      },
      {
        index: "02",
        title: "Aravalli Wellness Sanctuary",
        subtitle: "Restorative desert botanical therapies.",
        description:
          "Saffron, vetiver, and rose oil treatments in quiet courtyard therapy pavilions.",
        image: MEDIA.spaBotanicalStones,
      },
    ],
    gallery: [
      {
        src: "/images/hotels/rajasthali-resort-and-spa/hero.jpg",
        alt: "Rajasthali Resort & Spa Aravalli palace facade at twilight in Kukas",
        caption: "Amber & Aravalli valley · Kukas - Jaipur",
        category: "Kukas - Jaipur",
      },
      {
        src: "/images/hotels/rajasthali-resort-and-spa/gallery-1.jpg",
        alt: "Aerial estate gardens and tented village at Rajasthali Resort & Spa",
        caption: "Ceremonial courtyard · Rajasthali Resort & Spa",
        category: "Kukas - Jaipur",
      },
      {
        src: "/images/hotels/rajasthali-resort-and-spa/room-2.jpg",
        alt: "Crimson silk luxury royal tent suite at Rajasthali",
        caption: "Royal Luxury Tent · Kukas - Jaipur",
        category: "Kukas - Jaipur",
      },
      {
        src: "/images/hotels/rajasthali-resort-and-spa/gallery-2.jpg",
        alt: "Limestone courtyard swimming pool beneath Aravalli hills",
        caption: "Courtyard pool · Rajasthali Resort & Spa",
        category: "Kukas - Jaipur",
      },
    ],
    faqs: [
      {
        question: "How far is Rajasthali Resort & Spa from Jaipur city and Amber Fort?",
        answer:
          "Located in Kukas along the Delhi-Jaipur highway, the resort sits 12 minutes from Amber Fort and roughly 35–45 minutes from Jaipur Airport and Pink City bazaars.",
      },
      {
        question: "What makes Kukas popular for destination weddings?",
        answer:
          "Kukas combines sweeping Aravalli backdrops, expansive heritage-style resort estates, easy highway access from Delhi NCR, and majestic courtyard spaces for unforgettable multi-day ceremonies.",
      },
    ],
  },
];

export const UPCOMING_DESTINATIONS: UpcomingDestination[] = [
  {
    slug: "goa",
    index: "01",
    name: "Goa",
    state: "Konkan Coast",
    category: "Coastal Sanctuary",
    expectedLaunch: "Late 2026",
    concept: "Portuguese-inspired coastal villas shaded by coconut palms and private sunset decks.",
    plannedOfferings: ["Private Plunge Villas", "Beachfront Sundowner Bar", "Intimate Coastal Weddings"],
    previewImage: UPCOMING_MEDIA.coastalPoolVilla,
  },
  {
    slug: "delhi",
    index: "02",
    name: "Delhi",
    state: "New Delhi",
    category: "Urban Flagship",
    expectedLaunch: "2027",
    concept: "An understated sanctuary hotel near Lutyens' avenues with diplomatic suites and courtyard dining.",
    plannedOfferings: ["Diplomatic Residences", "Member Reading Salon", "Executive Boardrooms"],
    previewImage: UPCOMING_MEDIA.delhiUrbanLobby,
  },
  {
    slug: "gurgaon",
    index: "03",
    name: "Gurgaon",
    state: "Haryana · NCR",
    category: "Executive & MICE",
    expectedLaunch: "2027",
    concept: "Architectural corporate retreat and urban lifestyle hotel tailored for leadership summits.",
    plannedOfferings: ["Convention Auditorium", "Skyline Pool Club", "Signature Brasserie"],
    previewImage: UPCOMING_MEDIA.contemporaryVilla,
  },
  {
    slug: "lucknow",
    index: "04",
    name: "Lucknow",
    state: "Uttar Pradesh",
    category: "Awadhi Heritage",
    expectedLaunch: "2027",
    concept: "Refined courtyard hospitality celebrating Nawabi architectural poise and heirloom Awadhi kitchens.",
    plannedOfferings: ["Awadhi Heirloom Dining", "Grand Veranda Lawns", "Heritage Courtyards"],
    previewImage: UPCOMING_MEDIA.heritageArchway,
  },
  {
    slug: "lansdowne",
    index: "05",
    name: "Lansdowne",
    state: "Garhwal · Uttarakhand",
    category: "Oak & Mist Retreat",
    expectedLaunch: "2027",
    concept: "Quiet cantonment ridge cottages surrounded by untouched oak forests and Himalayan silence.",
    plannedOfferings: ["Ridge Cottages", "Stargazing Decks", "Forest Tea Pavilion"],
    previewImage: UPCOMING_MEDIA.mistyValleyForest,
  },
  {
    slug: "nainital",
    index: "06",
    name: "Nainital",
    state: "Kumaon · Uttarakhand",
    category: "Lake & Hill Estate",
    expectedLaunch: "2027",
    concept: "Restored colonial summerhouse suites overlooking mist-wrapped Himalayan valleys.",
    plannedOfferings: ["Valley Suites", "Sunroom Conservatory", "Kumaoni Hearth"],
    previewImage: UPCOMING_MEDIA.pineRetreat,
  },
  {
    slug: "mussoorie",
    index: "07",
    name: "Mussoorie",
    state: "Garhwal · Uttarakhand",
    category: "Cloud-Line Resort",
    expectedLaunch: "2027",
    concept: "Elevated cedar-and-stone suites perched above the Doon valley with sweeping winterline views.",
    plannedOfferings: ["Winterline Suites", "Heated Infinity Pool", "Library Lounge"],
    previewImage: UPCOMING_MEDIA.hillsideCottage,
  },
  {
    slug: "sariska",
    index: "08",
    name: "Sariska",
    state: "Alwar · Rajasthan",
    category: "Wilderness & Aravalli",
    expectedLaunch: "2027",
    concept: "Earthy limestone safari lodges bordering Sariska's rugged valleys and historic forts.",
    plannedOfferings: ["Safari Tented Suites", "Naturalist Campfires", "Stepwell Courtyard"],
    previewImage: UPCOMING_MEDIA.safariLandscape,
  },
  {
    slug: "jaipur",
    index: "09",
    name: "Jaipur",
    state: "Pink City · Rajasthan",
    category: "Boutique Haveli",
    expectedLaunch: "2027",
    concept: "A heritage urban haveli near Jaipur's historic quarters designed for cultural immersions.",
    plannedOfferings: ["Courtyard Haveli Suites", "Rooftop Baradari", "Artisan Atelier"],
    previewImage: UPCOMING_MEDIA.palaceGardens,
  },
  {
    slug: "pushkar",
    index: "10",
    name: "Pushkar",
    state: "Ajmer · Rajasthan",
    category: "Desert Rose Oasis",
    expectedLaunch: "2027",
    concept: "Whitewashed desert pavilion villas nestled among rose orchards and serene dune ridges.",
    plannedOfferings: ["Rose Orchard Villas", "Dune Sundowners", "Mindful Spa"],
    previewImage: UPCOMING_MEDIA.gardenCourtyard,
  },
  {
    slug: "jodhpur",
    index: "11",
    name: "Jodhpur",
    state: "Marwar · Rajasthan",
    category: "Sandstone Sanctuary",
    expectedLaunch: "2027",
    concept: "Sun-baked red sandstone villas looking toward Mehrangarh's silhouette and desert skies.",
    plannedOfferings: ["Fort-View Terraces", "Stepwell Dining", "Marwar Celebrations"],
    previewImage: UPCOMING_MEDIA.heritageFort,
  },
];

export function getLocationBySlug(slug: string): ActiveLocation | undefined {
  return ACTIVE_LOCATIONS.find((loc) => loc.slug === slug);
}
