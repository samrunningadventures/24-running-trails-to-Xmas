/*
 * 24 Running Trails to Xmas – alle gegevens staan in dit bestand.
 *
 * Nieuwe dag toevoegen: kopieer het blok van dag 1, pas de velden aan en zet het
 * op de juiste plek in de lijst. Velden die je leeg laat (of weglaat) worden
 * gewoon niet getoond.
 *
 * Coördinaten vinden: zoek de plek op in Google Maps, klik met rechts op het
 * startpunt en klik op de twee getallen bovenaan het menu om ze te kopiëren.
 *
 * Instagram-link: gebruik de link zonder het stukje "?hvrq=..." of "?igsh=...".
 *
 * Foto's: zet ze in de map "images" en noem ze in `images`. Eén foto = één foto,
 * meerdere = een slideshow. Zonder foto's verschijnt de illustratie (`landscape`).
 *   images: ["images/dag-1-1.jpg", "images/dag-1-2.jpg"]
 * Of met extra info per foto:
 *   images: [{ src: "images/dag-1-1.jpg", alt: "Bospad bij Het Loo", caption: "Start bij Bosloo", position: "center 30%" }]
 *   - alt: korte beschrijving voor schermlezers (anders de titel van de dag)
 *   - caption: tekstje onderin de foto (optioneel)
 *   - position: welk deel zichtbaar blijft als de foto wordt bijgesneden (optioneel)
 */

window.TRAILS_CONFIG = {
  year: 2026,
  timeZone: "Europe/Amsterdam",
  instagramProfileUrl: "https://www.instagram.com/sam.runninggirl/",
};

window.TRAILS = [
  {
    day: 1,
    title: "Radio Kootwijk, Hoog Buurlo",
    location: "Radio Kootwijk",
    coords: [52.17839, 5.85618],
    parking: "Parkeerplaats Hoog Buurlo (gratis parkeren)",
    parkingQuery: "Parkeerplaats Hoog Buurlo, Apeldoorn",
    parkingCoords: null, // optioneel, bijv. [52.24, 5.93]
    distance: "4,5 tot 12,5 km",
    routes: "2 unieke routes, geel is 4,5km en rood 12,5km",
    suitableFor: ["Hardlopen", "Wandelen"],
    landscape: "forest", // forest | dunes | heath | river
    images: [
      { src: "images/Radiokootwijk.jpg", alt: "Radio Kootwijk", caption: "Schaapskooi" },
      "images/Radiokootwijk2.jpg",
      "images/Radiokootwijk3.jpg",
    ],
    intro: "Perfecte plek voor hardlopen of wandelen 🙏",
    description: "Bekijk de reel voor sfeerimpressie van de route",
    hashtags: ["hardlopen", "running", "trail", "trailrun", "radiokootwijk"],
    instagramUrl: "https://www.instagram.com/reel/Dgaku5fhycw/?lqvp=MXB0OHkxZ2hhYnJhMw==",
  },
  {
    day: 2,
    title: "Oisterwijkse Vennen en Bossen",
    location: "Oisterwijk",
    coords: [51.5635, 5.1977],
    parking: "Parkeerplaats bij bezoekerscentrum Groot Speijck (gratis parkeren)",
    parkingQuery: "Parkeerplaats Bezoekerscentrum Groot Speijck, Oisterwijk",
    parkingCoords: null, // optioneel, bijv. [52.24, 5.93]
    distance: "1,5 tot 10 km",
    routes: "Veel verschillende routes. Mijn favoriet is de 14-vennenroute, blauwe bordjes",
    suitableFor: ["Hardlopen", "Wandelen"],
    landscape: "forest", // forest | dunes | heath | river
    images: [
      { src: "images/Vennen1.jpg", alt: "Vennen", caption: "Oisterwijkse vennen en bossen" },
      "images/Vennen2.jpg",
      "images/Vennen3.jpg",
    ],
    intro: "Sprookje in Brabant, dat je wil ontdekken 🙏",
    description: "",
    hashtags: ["hardlopen", "running", "trail", "trailrun", "oisterwijksevennenenbossen"],
    instagramUrl: "https://www.instagram.com/sam.runninggirl/",
  },
  {
    day: 3,
    title: "Stadpark Berg en Bos",
    location: "Apeldoorn",
    coords: [52.2153836, 5.9184079],
    parking: "P2 Parkeerplaats Apenheul & Berg en Bos. Direct bij de start",
    parkingQuery: "P2 parkeerplaats Apenheul & Berg en Bos.",
    parkingCoords: null, // optioneel, bijv. [52.24, 5.93]
    distance: "10km",
    routes: "Gele route is 10km",
    suitableFor: ["Hardlopen", "Wandelen"],
    landscape: "forest", // forest | dunes | heath | river
    images: [
      { src: "images/Bergenbos1.jpg", alt: "Stadpark Berg & Bos", caption: "Stadspark Berg & Bos" },
      "images/Bergenbos2.jpg",
      "images/Bergenbos3.jpg",
    ],
    intro: "Perfecte plek voor hardlopen of wandelen. En wie weet spot je een zwijntje 🙏",
    description: "",
    hashtags: ["hardlopen", "running", "trail", "trailrun", "bergenbos"],
    instagramUrl: "https://www.instagram.com/sam.runninggirl/",
  },
  {
    day: 4,
    title: "Promenade de la Hoegne",
    location: "Jalhay, Belgie",
    coords: [50.50823, 5.96040],
    parking: "Pont de belleheid, goed om te weten. Je rijdt door het water naar de parkeerplaats. Ongeveer 10cm diep",
    parkingQuery: "Pont de Belleheid.",
    parkingCoords: null, // optioneel, bijv. [52.24, 5.93]
    distance: "11,5km",
    routes: "Zie link in insta bio voor GPX 11,5km. Blauwe kruisjes is 8km",
    suitableFor: ["Hardlopen", "Wandelen"],
    landscape: "forest", // forest | dunes | heath | river
    images: [
      { src: "images/Prom1.jpg", alt: "Promenade de la Hoegne", caption: "Promenade de la Hoegne" },
      "images/Prom2.jpg",
      "images/Prom3.jpg",
    ],
    intro: "Prachtige plek in de Ardennen in Belgie 🙏",
    description: "",
    hashtags: ["hardlopen", "running", "trail", "trailrun", "ardennen"],
    instagramUrl: "https://www.instagram.com/sam.runninggirl/",
  },
  {
    day: 5,
    title: "Deelerwoud",
    location: "Deelen",
    coords: [52.06190, 5.89854],
    parking: "Parkeerplaats Deelerwoud",
    parkingQuery: "Parkeerplaats Deelerwoud",
    parkingCoords: null, // optioneel, bijv. [52.24, 5.93]
    distance: "8,5km",
    routes: "Rode Deelerheid 6,5km & groene route Hartenhulberg 8,5km",
    suitableFor: ["Hardlopen", "Wandelen"],
    landscape: "forest", // forest | dunes | heath | river
    images: [
      { src: "images/Deelerwoud1.jpg", alt: "Deelerwoud", caption: "Deelerwoud" },
      "images/Deelerwoud2.jpg",
      "images/Deelerwoud3.jpg",
    ],
    intro: "Schotse Hooglander en herten kom je hier regelmatig tegen 🙏",
    description: "",
    hashtags: ["hardlopen", "running", "trail", "trailrun", "Deelerwoud"],
    instagramUrl: "https://www.instagram.com/sam.runninggirl/",
  },
  {
    day: 6,
    title: "Reindersmeer Maasduinen",
    location: "Well",
    coords: [51.5745, 6.0863],
    parking: "parkeerplaats bij Bezoekerscentrum De Maasduinen",
    parkingQuery: "Bezoekerscentrum De Maasduinen",
    parkingCoords: null, // optioneel, bijv. [52.24, 5.93]
    distance: "5km",
    routes: "Rondje meer met pontje is 5km. Anders 8km",
    suitableFor: ["Hardlopen", "Wandelen"],
    landscape: "forest", // forest | dunes | heath | river
    images: [
      { src: "images/Reindersmeer1.jpg", alt: "Reindersmeer", caption: "Reindersmeer" },
      "images/Reindersmeer2.jpg",
      "images/Reindersmeer3.jpg",
    ],
    intro: "Het pontje over is wel echt een must do 🙏",
    description: "",
    hashtags: ["hardlopen", "running", "trail", "trailrun", "Reindersmeer"],
    instagramUrl: "https://www.instagram.com/sam.runninggirl/",
  },
    {
    day: 7,
    title: "Paleispark het Loo",
    location: "Apeldoorn",
    coords: [52.2323, 5.9263],
    parking: "parkeerplaats Bosloo Paleisppark",
    parkingQuery: "Parkeerplaats Bosloo",
    parkingCoords: null, // optioneel, bijv. [52.24, 5.93]
    distance: "2km - 12,km",
    routes: "Gele route is 2km, blauwe route 4,5km, rode route 7km, zwarte is 8,5km en wit is mijn favoriete van 12,5km",
    suitableFor: ["Hardlopen", "Wandelen"],
    landscape: "forest", // forest | dunes | heath | river
    images: [
      { src: "images/paleis1.jpg", alt: "Paleispark", caption: "Paleispark het Loo" },
      "images/paleis2.jpg",
      "images/paleis3.jpg",
    ],
    intro: "De hertenwijde wil je niet overslaan 🙏",
    description: "",
    hashtags: ["hardlopen", "running", "trail", "trailrun", "Paleispark"],
    instagramUrl: "https://www.instagram.com/sam.runninggirl/",
  },
    {
    day: 8,
    title: "Meijendel",
    location: "Wassenaar",
    coords: [52.130565, 4.358735],
    parking: "parkeerplaats Kievietsduin",
    parkingQuery: "Parkeerplaats Kievietsduin",
    parkingCoords: null, // optioneel, bijv. [52.24, 5.93]
    distance: "4,5km - 15,km",
    routes: "4,5km vanaf bezoekerscentrum de Tapuit. 3,2 Eikenroute of lange ronde van 15,5km  door het duingebied",
    suitableFor: ["Hardlopen", "Wandelen"],
    landscape: "forest", // forest | dunes | heath | river
    images: [
      { src: "images/paleis1.jpg", alt: "Meijendel", caption: "Meijendel" },
      "images/paleis2.jpg",
      "images/paleis3.jpg",
    ],
    intro: "Zand en duinen🙏",
    description: "",
    hashtags: ["hardlopen", "running", "trail", "trailrun", "Meijendel"],
    instagramUrl: "https://www.instagram.com/sam.runninggirl/",
  },
      {
    day: 9,
    title: "Het Leesten",
    location: "Ugchelen",
    coords: [52.1848178, 5.933306], 
    parking: "Informatiecentrum het Leesten",
    parkingQuery: "Informatiecentrum Het Leesten",
    parkingCoords: null, // optioneel, bijv. [52.24, 5.93]
    distance: "4,5 en 5,5 km",
    routes: "Paarse route is 5,5km en rode route 4,5km",
    suitableFor: ["Hardlopen", "Wandelen"],
    landscape: "forest", // forest | dunes | heath | river
    images: [
      { src: "images/paleis1.jpg", alt: "Het Leesten", caption: "Het Leesten" },
      "images/paleis2.jpg",
      "images/paleis3.jpg",
    ],
    intro: "Prachtige heide en grote kans op wild spotten in de ochtend 🙏",
    description: "",
    hashtags: ["hardlopen", "running", "trail", "trailrun", "Hetleesten"],
    instagramUrl: "https://www.instagram.com/sam.runninggirl/",
  },
      {
    day: 10,
    title: "Herperduin",
    location: "Herpen",
    coords: [51.765890, 5.62141],
    parking: "Restaurant de Kriekeput",
    parkingQuery: "Restaurant de Kriekeput",
    parkingCoords: null, // optioneel, bijv. [52.24, 5.93]
    distance: "5km",
    routes: "5km knooppunten route, 9,6km rondwandeling herperduin",
    suitableFor: ["Hardlopen", "Wandelen"],
    landscape: "forest", // forest | dunes | heath | river
    images: [
      { src: "images/paleis1.jpg", alt: "Herperduin", caption: "Herperduin" },
      "images/paleis2.jpg",
      "images/paleis3.jpg",
    ],
    intro: "Uitkijktoren en duinen zonder zand 🙏",
    description: "",
    hashtags: ["hardlopen", "running", "trail", "trailrun", "Herperduin"],
    instagramUrl: "https://www.instagram.com/sam.runninggirl/",
  },
      {
    day: 11,
    title: "Watervallen van Coo",
    location: "Coo",
    coords: [50.39102, 5.87359],
    parking: "parkeerplaats Petit-coo",
    parkingQuery: "Parkeerplaats petit-coo",
    parkingCoords: null, // optioneel, bijv. [52.24, 5.93]
    distance: "3km-10km",
    routes: "Bekijk de routes bij het bezoekerscentrum. ",
    suitableFor: ["Hardlopen", "Wandelen"],
    landscape: "forest", // forest | dunes | heath | river
    images: [
      { src: "images/paleis1.jpg", alt: "Watervallen van Coo", caption: "Watervallen van Coo" },
      "images/paleis2.jpg",
      "images/paleis3.jpg",
    ],
    intro: "Watervallen van Coo 🙏",
    description: "",
    hashtags: ["hardlopen", "running", "trail", "trailrun", "Coo"],
    instagramUrl: "https://www.instagram.com/sam.runninggirl/",
  },
      {
    day: 12,
    title: "Loenermark",
    location: "Loenen",
    coords: [52.1006322, 5.9956028],
    parking: "Schaapskooi Loenermark",
    parkingQuery: "Schaapskooi Loenermark",
    parkingCoords: null, // optioneel, bijv. [52.24, 5.93]
    distance: "5km - 13,5km",
    routes: "Gele zwerfkijen route is 13,5km de witte route is 7km ",
    suitableFor: ["Hardlopen", "Wandelen"],
    landscape: "forest", // forest | dunes | heath | river
    images: [
      { src: "images/paleis1.jpg", alt: "Loenermark", caption: "Loenermark" },
      "images/paleis2.jpg",
      "images/paleis3.jpg",
    ],
    intro: "Prachtige heide 🙏",
    description: "",
    hashtags: ["hardlopen", "running", "trail", "trailrun", "Loenermark"],
    instagramUrl: "https://www.instagram.com/sam.runninggirl/",
  },
  
  // Dagen 13 t/m 24: hier toevoegen
];
