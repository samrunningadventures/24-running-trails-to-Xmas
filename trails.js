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
    landscape: "forest", // forest | dunes | heath | river
    images: [
      { src: "images/Radiokootwijk.jpg", alt: "Radio Kootwijk", caption: "Schaapskooi" },
      "images/Radiokootwijk2.jpg",
      "images/Radiokootwijk3.jpg",
    ],
    intro: "Perfecte plek voor hardlopen of wandelen 🙏",
    description: "Bekijk de reel voor sfeerimpressie van de route",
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
    landscape: "forest", // forest | dunes | heath | river
    images: [
      { src: "images/Vennen1.jpg", alt: "Vennen", caption: "Oisterwijkse vennen en bossen" },
      "images/Vennen2.jpg",
      "images/Vennen3.jpg",
    ],
    intro: "Sprookje in Brabant, dat je wil ontdekken 🙏",
    description: "",
    instagramUrl: "https://www.instagram.com/reels/DgdJkuUh-T9/",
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
    landscape: "forest", // forest | dunes | heath | river
    images: [
      { src: "images/Bergenbos1.jpg", alt: "Stadpark Berg & Bos", caption: "Stadspark Berg & Bos" },
      "images/Bergenbos2.jpg",
      "images/Bergenbos3.jpg",
    ],
    intro: "Perfecte plek voor hardlopen of wandelen. En wie weet spot je een zwijntje 🙏",
    description: "",
    instagramUrl: "https://www.instagram.com/reels/DgfuXvghPQa/",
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
    landscape: "forest", // forest | dunes | heath | river
    images: [
      { src: "images/Prom1.jpg", alt: "Promenade de la Hoegne", caption: "Promenade de la Hoegne" },
      "images/Prom2.jpg",
      "images/Prom3.jpg",
    ],
    intro: "Prachtige plek in de Ardennen in Belgie 🙏",
    description: "",
    instagramUrl: "https://www.instagram.com/reels/DgiTDwABsMb/",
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
    landscape: "forest", // forest | dunes | heath | river
    images: [
      { src: "images/Deelerwoud1.jpg", alt: "Deelerwoud", caption: "Deelerwoud" },
      "images/Deelerwoud2.jpg",
      "images/Deelerwoud3.jpg",
    ],
    intro: "Schotse Hooglander en herten kom je hier regelmatig tegen 🙏",
    description: "",
    instagramUrl: "https://www.instagram.com/reels/Dgk37JcBTWv/",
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
    landscape: "forest", // forest | dunes | heath | river
    images: [
      { src: "images/Reindersmeer1.jpg", alt: "Reindersmeer", caption: "Reindersmeer" },
      "images/Reindersmeer2.jpg",
      "images/Reindersmeer3.jpg",
    ],
    intro: "Het pontje over is wel echt een must do 🙏",
    description: "",
    instagramUrl: "https://www.instagram.com/reels/DgncwKjh_65/",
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
    landscape: "forest", // forest | dunes | heath | river
    images: [
      { src: "images/Paleis1.jpg", alt: "Paleispark", caption: "Paleispark het Loo" },
      "images/Paleis2.jpg",
      "images/Paleis3.jpg",
    ],
    intro: "De hertenwijde wil je niet overslaan 🙏",
    description: "",
    instagramUrl: "https://www.instagram.com/reels/DgqBhCmBzZj/",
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
    landscape: "forest", // forest | dunes | heath | river
    images: [
      "images/dag8.jpeg",
      "images/dag8-2.jpeg",
      "images/dag8-3.jpeg"
    ],
    intro: "Zand en duinen🙏",
    description: "",
    instagramUrl: "https://www.instagram.com/reels/DgsmRByB2na/",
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
    landscape: "forest", // forest | dunes | heath | river
    images: [
      "images/dag9.PNG",
      "images/dag9-2.PNG"
    ],
    intro: "Prachtige heide en grote kans op wild spotten in de ochtend 🙏",
    description: "",
    instagramUrl: "https://www.instagram.com/reels/DgvLFYqBfKF/",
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
    landscape: "forest", // forest | dunes | heath | river
    images: [
      "images/d10.PNG",
      "images/d10-2.PNG",
      "images/d10-3.PNG",
    ],
    intro: "Uitkijktoren en duinen zonder zand 🙏",
    description: "",
    instagramUrl: "https://www.instagram.com/reels/Dgxv6heB8NM/",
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
    landscape: "forest", // forest | dunes | heath | river
    images: [
      "images/d11.jpeg",
      "images/d11-2.PNG",
      "images/d11-3.jpeg",
    ],
    intro: "Watervallen van Coo 🙏",
    description: "",
    instagramUrl: "https://www.instagram.com/reels/Dg0UtuJBLvw/",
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
    landscape: "forest", // forest | dunes | heath | river
    images: [
      "images/dag12.JPG.jpeg",
      "images/dag12-2.PNG",
      "images/dag12-3.PNG",
    ],
    intro: "Prachtige heide 🙏",
    description: "",
    instagramUrl: "https://www.instagram.com/reels/Dg25eNOhiJI/",
  },
  {
    day: 13,
    title: "W7 Mullerthal",
    location: "Mullterhal",
    coords: [49.789551, 6.305213],
    parking: "Touristcenter Heringer Millen",
    parkingQuery: "Touristcenter Heringer Millen",
    parkingCoords: null, // optioneel, bijv. [52.24, 5.93]
    distance: "10km",
    routes: "Lokale wandelroute W7 is 10,2km en ongeveer 240 hoogtemeters",
    landscape: "forest", // forest | dunes | heath | river
    images: [
      "images/d13.PNG",
      "images/d13-2.PNG",
      "images/d13-3.jpeg",
    ],
    intro: "Ga vroeg de Schiessentumpel is de populairste plek van de regio en in de middag is het daar behoorlijk druk 🙏",
    description: "",
    instagramUrl: "https://www.instagram.com/reels/Dg5eNwMh6nj/",
  },
  {
    day: 14,
    title: "Recreatieplas Zeumeren",
    location: "Zeumeren",
    coords: [52.174835, 5.623376],
    parking: "Recreatiegebied Zeumeren",
    parkingQuery: "Recreatiegebied Zeumeren",
    parkingCoords: null, // optioneel, bijv. [52.24, 5.93]
    distance: "3,5km",
    routes: "Hardlooproute van 3,5km rondom het meer. Rondje voorthuizen is 15,4km",
    landscape: "forest", // forest | dunes | heath | river
    images: [
      "images/dag14.PNG",
      "images/dag14-2.PNG"
    ],
    intro: "Combineer met een run en dip. Winter of zomer het kan allemaal🙏",
    description: "",
    instagramUrl: "https://www.instagram.com/reels/Dg8DHg0hMS7/",
  },
  {
    day: 15,
    title: "Overasseltse en hatertse Vennen",
    location: "Overasselt",
    coords: [51.7948204, 5.7997508],
    parking: "De diervoort",
    parkingQuery: "De diervoort",
    parkingCoords: null, // optioneel, bijv. [52.24, 5.93]
    distance: "3,5km en 6,5km",
    routes: "Rode roude van 3,5km en gele route van 6,5km",
    landscape: "forest", // forest | dunes | heath | river
    images: [
      "images/dag15.JPG.jpeg",
      "images/dag15-2.PNG",
      "images/dag15-3.PNG",
    ],
    intro: "Plan je run zodat je eindigt als de landwinkel open is. Dan kun je bij De Diervoort koeien aaien en zelfgemaakte kaas scoren🙏",
    description: "",
    instagramUrl: "https://www.instagram.com/reels/Dg-nzxrBT9w/",
  },
  {
    day: 16,
    title: "Ugcheler Markepad Klompenpad",
    location: "Ugchelen",
    coords: [52.1848178, 5.933306],
    parking: "Bospaviljoen 't Leesten",
    parkingQuery: "Bospaviljoen 't Leesten",
    parkingCoords: null, // optioneel, bijv. [52.24, 5.93]
    distance: "11km",
    routes: "Klompenpad van 11km. In te korten naar 9,5km",
    landscape: "forest", // forest | dunes | heath | river
    images: [
      "images/d16.PNG",
      "images/d16-2.PNG",
      "images/d16-3.PNG",
    ],
    intro: "In de sprengen leeft de beekprik, een zeldzaam visje. Kom in het voorjaar terug, dan kun je soms zien paaien🙏",
    description: "",
    instagramUrl: "https://www.instagram.com/reels/DhBMqLTB0uq/",
  },
  {
    day: 17,
    title: "Meer van Nisramont",
    location: "Lac de Nisramont",
    coords: [50.1443, 5.6692],
    parking: "Barrage de Nisramont",
    parkingQuery: "Barrage de Nisramont",
    parkingCoords: null, // optioneel, bijv. [52.24, 5.93]
    distance: "14km",
    routes: "14km lang het meer van Nisramont en de ourthe. Volg de rode ruit",
    landscape: "forest", // forest | dunes | heath | river
    images: [
      "images/dag17.PNG",
      "images/dag17-2.PNG",
      "images/dag17-3.jpeg",
    ],
    intro: "Je hebt hier weinig bereik met je telefoon, goed op letten. En neem voldoende eten en drinken mee. Je komt niks tegen onderweg🙏",
    description: "",
    instagramUrl: "https://www.instagram.com/reels/DhDxdn4BMUk/",
  },
  {
    day: 18,
    title: "N70 Berg en Dal",
    location: "Berg en Dal",
    coords: [51.8157, 5.9437],
    parking: "Parkeerplaats De Holderurn",
    parkingQuery: "Parkeerplaats de Holderurn",
    parkingCoords: null, // optioneel, bijv. [52.24, 5.93]
    distance: "14km",
    routes: "14,2km en 375 hoogtemeters. Volg de groene paaltjes",
    landscape: "forest", // forest | dunes | heath | river
    images: [
      "images/dag18.PNG",
      "images/dag18-2.PNG",
      "images/dag18-3.PNG",
    ],
    intro: "De N70 is enorm populair bij runners en wandelaars. In het weekend kan het er best druk zijn🙏",
    description: "",
    instagramUrl: "https://www.instagram.com/reels/DhGWOmGhoe_/",
  },
  {
    day: 19,
    title: "Vertical track Coo",
    location: "Coo",
    coords: [50.39102, 5.87359],
    parking: "parkeerplaats Petit-coo",
    parkingQuery: "parkeerplaats Petit-coo",
    parkingCoords: null, // optioneel, bijv. [52.24, 5.93]
    distance: "1,2km",
    routes: "1,2km en 265 hoogtemeters. Stijging van 22% gemiddeld",
    landscape: "forest", // forest | dunes | heath | river
    images: [
      "images/dag19.PNG",
      "images/dag19-1.PNG"
    ],
    intro: "Goed om te weten, let op bij het oversteken naar het start punt🙏",
    description: "",
    instagramUrl: "https://www.instagram.com/reels/DhI_MHqTL2X/",
  },
  {
    day: 20,
    title: "Stuibenfallen en plansee",
    location: "Reutte",
    coords: [47.493066, 10.750144],
    parking: "Oberer Parkplatz Am stuibenfall",
    parkingQuery: "Oberer Parkplatz Am stuibenfall",
    parkingCoords: null, // optioneel, bijv. [52.24, 5.93]
    distance: "12,5km",
    routes: "12,5km. Volg bordjes stuibenfalle, naar Plansee, naar Heiterwangersee. Dezelfde weg terug alleen dan naar Ministersteig.",
    landscape: "forest", // forest | dunes | heath | river
    images: [
      "images/d20.PNG",
      "images/d20-2.PNG",
      "images/d20-3.jpeg"
    ],
    intro: "Ik was er rond 09.00 uur en had de route bijna helemaal voor mezelf🙏",
    description: "",
    instagramUrl: "https://www.instagram.com/reels/DhI_MHqTL2X/",
  },
  {
    day: 21,
    title: "Bussloo",
    location: "Voorst",
    coords: [52.2016, 6.1119],
    parking: "Recreatiegebied Bussloo",
    parkingQuery: "Recreatiegebied Bussloo",
    parkingCoords: null, // optioneel, bijv. [52.24, 5.93]
    distance: "7,5",
    routes: "Ronde van 7,5km uitgezet. Ga je over de brug dan kort je hem in naar ca. 5km",
    landscape: "forest", // forest | dunes | heath | river
    images: [
      "images/d21.PNG",
      "images/d21-2.PNG",
      "images/d21-3.jpeg"
    ],
    intro: "Leuk te combineren met een run en dip🙏",
    description: "",
    instagramUrl: "https://www.instagram.com/reels/DhI_MHqTL2X/",
  },
  {
    day: 22,
    title: "Ermelose heide",
    location: "Ermelo",
    coords: [52.2782878, 5.6696685],
    parking: "Parkeerplaats Schaapskooi Ermelo",
    parkingQuery: "Parkeerplaats Schaapskooi Ermelo",
    parkingCoords: null, // optioneel, bijv. [52.24, 5.93]
    distance: "3-13km",
    routes: "Verschillende routes, bij de start vind je een bord",
    landscape: "forest", // forest | dunes | heath | river
    images: [
      "images/d22.PNG",
      "images/d22-2.jpeg"
    ],
    intro: "In maart is er een lammetjes dag. Zeker de moeite waard dan🙏",
    description: "",
    instagramUrl: "https://www.instagram.com/reels/DhI_MHqTL2X/",
  },
  {
    day: 23,
    title: "Sint Anthonis",
    location: "Sint Anthonis",
    coords: [51.6265, 5.8612],
    parking: "Natuurpoort de Heksenboom en parkeerplats wandelroutes staatsbosbeheer",
    parkingQuery: "Natuurpoort de Heksenboom en parkeerplats wandelroutes staatsbosbeheer",
    parkingCoords: null, // optioneel, bijv. [52.24, 5.93]
    distance: "6,6km en 13,4km",
    routes: "Gele route van 6,6km (in te korten naar 3km) en groene route van 13,4km",
    landscape: "forest", // forest | dunes | heath | river
    images: [
      "images/d23.PNG",
      "images/d23-2.PNG",
      "images/d23-3.PNG"
    ],
    intro: "Spot jij de schotse hooglanders?🙏",
    description: "",
    instagramUrl: "https://www.instagram.com/reels/DhI_MHqTL2X/",
  },
  {
    day: 24,
    title: "Teuflissche acht, duivels acht",
    location: "Ernzen",
    coords: [49.8425533, 6.4343774],
    parking: "Parkplatz Teufelsschluch und Dinosaurierpark",
    parkingQuery: "Parkplatz Teufelsschluch und Dinosaurierpark",
    parkingCoords: null, // optioneel, bijv. [52.24, 5.93]
    distance: "7,5km",
    routes: "Volg de bordjes van de duivelse acht",
    landscape: "forest", // forest | dunes | heath | river
    images: [
      "images/d24.jpeg",
      "images/d24-2.jpeg",
      "images/d24-3.PNG"
    ],
    intro: "Maak een kleine omwweg naar de Irrel Waterval, is de moeite waard.🙏",
    description: "",
    instagramUrl: "https://www.instagram.com/reels/DhI_MHqTL2X/",
  },
  // Check foto's elke dag. & Link naar juiste instagram reel. Check alle parkeerplekken.
];
