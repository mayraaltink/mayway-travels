// Reisroutes per bestemming voor de RouteAtlas.
// `key` verwijst naar de vertalingen in ui.ts: `${key}.title`, `${key}.subtitle` en `${key}.expand`.
// x/y zijn posities op de kaart-svg van dat land; stops staan in reisvolgorde.

// via: onzichtbaar tussenpunt (geen pin/nummer), alleen om de lijn over land te laten lopen
// pos (optioneel): welk deel van de foto in beeld blijft, bijv. "right center" of "50% 70%"
export type RouteStop = { name: string; img: string; x: number; y: number; via?: boolean; pos?: string };

// Na Rottnest Island terug naar het vasteland (Fremantle), zodat de lijn niet over zee loopt
const backToMainland: RouteStop = { name: "", img: "", x: 222, y: 453, via: true };
// extras (optioneel): losse stops die je aan de route kunt toevoegen (kaartje linksonder bij de kaart);
// aanklikken toont alleen een rondje met de naam op de kaart, geen foto
export type RouteExtra = { name: string; x: number; y: number };
// photos: true = foto per stop tonen; zonder (de standaard) alleen naam + tekst, zolang de foto's nog niet uitgezocht zijn
export type RouteDef = { key: string; stops: RouteStop[]; extras?: RouteExtra[]; photos?: boolean };

const au = (file: string) => `/images/australia/routes/${file}.jpg`;
const nz = (file: string) => `/images/new-zealand/routes/${file}.jpg`;
// eigen foto's in public/images/new-zealand (ook gebruikt bij de hotspots)
const nzp = (file: string) => `/images/new-zealand/${file}.jpg`;
const fj = (file: string) => `/images/fiji/routes/${file}.jpg`;

export const australiaRoutes: RouteDef[] = [
  {
    key: "routes.east",
    photos: true,
    stops: [
      { name: "Sydney", img: "/images/hotspots%20aus/sydje.jpg", x: 757, y: 482 },
      { name: "Byron Bay", img: "/images/australia/byronbay.jpg", x: 802, y: 385 },
      { name: "Gold Coast", img: "/images/hotspots%20aus/surfers.jpg", x: 800, y: 373 },
      { name: "Brisbane", img: "/images/hotspots%20aus/brisbane.jpg", x: 795, y: 362 },
      { name: "Noosa", img: "/images/hotspots%20aus/noosa.JPG", x: 798, y: 343 },
      { name: "Fraser Island", img: "/images/hotspots%20aus/fraser.jpg", x: 804, y: 322 },
      // tussenpunt (vroeger de stop 1770), zodat de lijn over land blijft lopen
      { name: "", img: "", x: 785, y: 302, via: true },
      { name: "The Whitsundays", img: "/images/hotspots%20aus/whitsundays.jpg", x: 743, y: 229 },
      { name: "Magnetic Island", img: "/images/hotspots%20aus/maggie.jpg", x: 717, y: 208 },
      { name: "Atherton Tablelands", img: "/images/hotspots%20aus/altheron.jpg", x: 686, y: 176 },
      { name: "Cairns", img: "/images/hotspots%20aus/greatbarrier.jpg", x: 698, y: 166 },
      { name: "Cape Tribulation", img: "/images/hotspots%20aus/cape.jpg", x: 693, y: 149 },
    ],
    extras: [
      { name: "Port Macquarie", x: 787, y: 437 },
      // SpotX = surfkamp bij Arrawarra
      { name: "SpotX", x: 794, y: 411 },
      { name: "Nimbin", x: 794, y: 386 },
      { name: "Moreton Island", x: 801, y: 356 },
      { name: "Rainbow Beach", x: 799, y: 334 },
      { name: "1770", x: 785, y: 302 },
      // Mackay: kuststad, vertrekpunt naar Eungella en Cape Hillsborough
      { name: "Mackay", x: 747, y: 245 },
      { name: "Eungella National Park", x: 737, y: 245 },
      { name: "Cape Hillsborough", x: 745, y: 240 },
      { name: "Mission Beach", x: 699, y: 186 },
      { name: "Port Douglas", x: 692, y: 158 },
    ],
  },
  {
    key: "routes.red",
    stops: [
      { name: "Alice Springs", img: au("red-3"), x: 507, y: 293 },
      { name: "Kings Canyon", img: au("red-4"), x: 469, y: 303 },
      { name: "Mount Conner", img: au("red-mount-conner"), x: 475, y: 328 },
      { name: "Uluru", img: au("red-1"), x: 462, y: 324 },
      { name: "Kata Tjuta", img: au("red-2"), x: 452, y: 320 },
    ],
  },
  {
    key: "routes.top",
    stops: [
      { name: "Darwin", img: au("top-1"), x: 467, y: 86 },
      { name: "Adelaide River", img: au("top-7"), x: 484, y: 89 },
      { name: "Kakadu National Park", img: au("top-2"), x: 502, y: 91 },
      { name: "Yellow Water", img: au("top-yellow-water"), x: 496, y: 95 },
      { name: "Katherine Gorge", img: au("top-6"), x: 494, y: 119 },
      { name: "Litchfield National Park", img: au("top-3"), x: 469, y: 99 },
    ],
    extras: [
      { name: "Jim Jim Falls", x: 505, y: 98 },
      { name: "Maguk (Barramundi Gorge)", x: 500, y: 101 },
      { name: "Upper Ikoymarrwa Falls", x: 502, y: 103 },
      { name: "Gunlom Falls", x: 498, y: 105 },
    ],
  },
  {
    key: "routes.west",
    stops: [
      { name: "Perth", img: au("west-1"), x: 221, y: 446 },
      { name: "Rottnest Island", img: au("west-2"), x: 209, y: 450 },
      backToMainland,
      { name: "Pinnacles Desert", img: au("west-pinnacles"), x: 214, y: 420 },
      // Jurien Bay en Geraldton: posities berekend vanaf Perth, Kalbarri en Exmouth op deze kaart
      { name: "Jurien Bay", img: au("west-jurien-bay"), x: 211, y: 415 },
      { name: "Geraldton", img: au("west-geraldton"), x: 205, y: 387 },
      { name: "Hutt Lagoon", img: au("west-hutt-lagoon"), x: 201, y: 376 },
      { name: "Kalbarri National Park", img: au("west-3"), x: 199, y: 367 },
      { name: "Shark Bay", img: au("west-shark-bay"), x: 199, y: 341 },
      { name: "Monkey Mia", img: au("west-7"), x: 194, y: 333 },
      { name: "Coral Bay", img: au("west-6"), x: 196, y: 283 },
      { name: "Exmouth", img: au("west-4"), x: 202, y: 258 },
      { name: "Cape Range National Park", img: au("west-cape-range"), x: 195, y: 263 },
    ],
  },
  {
    key: "routes.south",
    stops: [
      { name: "Perth", img: au("south-1"), x: 221, y: 446 },
      { name: "Rottnest Island", img: au("south-rottnest"), x: 209, y: 450 },
      backToMainland,
      { name: "", img: "", x: 219, y: 470, via: true },
      { name: "Busselton & Dunsborough", img: au("south-busselton"), x: 213, y: 475 },
      { name: "Margaret River", img: au("south-2"), x: 210, y: 484 },
      { name: "Pemberton", img: au("south-3"), x: 223, y: 492 },
      { name: "Denmark", img: au("south-4"), x: 239, y: 500 },
      { name: "Albany", img: au("south-5"), x: 250, y: 501 },
      { name: "Bremer Bay", img: au("south-6"), x: 270, y: 490 },
      { name: "Esperance", img: au("south-7"), x: 309, y: 481 },
      { name: "Cape Le Grand National Park", img: au("south-8"), x: 319, y: 480 },
      { name: "Duke of Orleans Bay", img: au("south-duke-of-orleans"), x: 327, y: 479 },
    ],
  },
];

export const newZealandRoutes: RouteDef[] = [
  {
    key: "routes.nz.north",
    photos: true,
    stops: [
      { name: "Auckland", img: nzp("auck"), x: 297, y: 134 },
      // om de Firth of Thames heen, dan langs de westkant van het schiereiland omhoog
      { name: "", img: "", x: 305, y: 150, via: true },
      { name: "", img: "", x: 322, y: 156, via: true },
      { name: "", img: "", x: 326, y: 143, via: true },
      { name: "Coromandel", img: nzp("coromandol"), x: 323, y: 131 },
      { name: "Cathedral Cove & Hot Water Beach", img: nzp("hotwater"), x: 332, y: 136 },
      { name: "Hobbiton", img: nzp("hobbiton"), x: 329, y: 180 },
      { name: "Rotorua", img: nzp("greenlake"), x: 349, y: 193 },
      { name: "Redwoods", img: nzp("woodstrail"), x: 351, y: 196 },
      { name: "Taupō", img: nzp("huka"), x: 343, y: 218 },
      { name: "Tongariro", img: nzp("tongariro"), x: 328, y: 238 },
      // landinwaarts naar het zuiden, niet over de baai aan de westkant
      { name: "", img: "", x: 322, y: 280, via: true },
      { name: "", img: "", x: 311, y: 305, via: true },
      { name: "", img: "", x: 304, y: 322, via: true },
      { name: "Wellington", img: nzp("wellington"), x: 298, y: 336 },
    ],
  },
  {
    // Rondreis: start en eindigt in Christchurch (het laatste punt is een via, zodat de lijn sluit zonder dubbele pin)
    key: "routes.nz.southisland",
    stops: [
      { name: "Christchurch", img: nz("canterbury-2"), x: 224, y: 439 },
      // net landinwaarts langs de oostkust
      { name: "", img: "", x: 229, y: 422, via: true },
      { name: "", img: "", x: 240, y: 406, via: true },
      { name: "", img: "", x: 247, y: 397, via: true },
      { name: "", img: "", x: 251, y: 391, via: true },
      { name: "", img: "", x: 256, y: 388, via: true },
      { name: "Kaikōura", img: nz("canterbury-1"), x: 260, y: 387 },
      { name: "", img: "", x: 262, y: 381, via: true },
      { name: "Picton", img: nz("west-1"), x: 271, y: 336 },
      // via Nelson om Tasman Bay heen
      { name: "", img: "", x: 256, y: 345, via: true },
      { name: "", img: "", x: 241, y: 348, via: true },
      { name: "", img: "", x: 232, y: 335, via: true },
      { name: "Abel Tasman", img: nz("west-2"), x: 236, y: 321 },
      { name: "", img: "", x: 185, y: 370, via: true },
      { name: "Punakaiki", img: nz("west-3"), x: 180, y: 375 },
      // net landinwaarts, anders buigt de lijn de zee in
      { name: "", img: "", x: 180, y: 381, via: true },
      { name: "", img: "", x: 178.5, y: 388, via: true },
      { name: "Hokitika", img: nz("west-4"), x: 168, y: 403 },
      { name: "Franz Josef", img: nz("west-5"), x: 139, y: 432 },
      { name: "Fox Glacier", img: nz("west-fox-glacier"), x: 134, y: 435 },
      { name: "Wānaka", img: nz("west-6"), x: 102, y: 492 },
      { name: "Queenstown", img: nz("west-7"), x: 86, y: 507 },
      { name: "Aoraki / Mount Cook", img: nz("canterbury-6"), x: 136, y: 448 },
      { name: "Lake Pukaki", img: nz("canterbury-5"), x: 138, y: 467 },
      { name: "Lake Tekapo", img: nz("canterbury-4"), x: 149, y: 460 },
      { name: "", img: "", x: 224, y: 439, via: true },
    ],
  },
  {
    // 5 dagen vanuit Queenstown; via-punten terug naar Queenstown, zodat de lijn niet dwars over de bergen loopt
    key: "routes.nz.queenstown",
    photos: true,
    stops: [
      { name: "Queenstown", img: nzp("queenstown"), x: 86, y: 507 },
      { name: "Glenorchy", img: nz("south-1"), x: 77, y: 499 },
      { name: "", img: "", x: 86, y: 507, via: true },
      // Coronet Peak en Arrowtown liggen op de route over de Crown Range naar Wānaka
      { name: "Coronet Peak", img: nzp("coronet"), x: 88, y: 501 },
      { name: "Arrowtown", img: nzp("arrowtown"), x: 92, y: 503 },
      { name: "Wānaka", img: nzp("wanaka"), x: 102, y: 492 },
      { name: "", img: "", x: 86, y: 507, via: true },
      { name: "Te Anau", img: nzp("teanau"), x: 53, y: 525 },
      // langs de Milford Road, tussen Te Anau en Milford Sound
      { name: "Mirror Lakes", img: nzp("mirrorlake"), x: 57, y: 508 },
      { name: "Milford Sound", img: nzp("milford"), x: 61, y: 491 },
    ],
  },
];

export const fijiRoutes: RouteDef[] = [
  {
    key: "routes.fiji.mamanuca",
    stops: [
      { name: "Port Denarau", img: fj("mamanuca-1"), x: 46, y: 227 },
      { name: "Malolo Island", img: fj("mamanuca-2"), x: 18, y: 226 },
      { name: "Castaway Island", img: fj("mamanuca-3"), x: 15, y: 222 },
      { name: "Mana Island", img: fj("mamanuca-4"), x: 11, y: 214 },
      { name: "Monuriki", img: fj("mamanuca-5"), x: 3, y: 206 },
    ],
  },
  {
    key: "routes.fiji.yasawa",
    stops: [
      { name: "Port Denarau", img: fj("yasawa-1"), x: 46, y: 227 },
      { name: "Waya Island", img: fj("yasawa-2"), x: 13, y: 164 },
      { name: "Naviti", img: fj("yasawa-3"), x: 30, y: 139 },
      { name: "Blue Lagoon", img: fj("yasawa-4"), x: 45, y: 119 },
      { name: "Sawa-i-Lau Caves", img: fj("yasawa-5"), x: 57, y: 105 },
    ],
  },
  {
    key: "routes.fiji.coral",
    stops: [
      { name: "Nadi", img: fj("coral-1"), x: 51, y: 231 },
      { name: "Natadola Beach", img: fj("coral-2"), x: 38, y: 271 },
      { name: "Sigatoka Sand Dunes", img: fj("coral-3"), x: 58, y: 280 },
      { name: "Coral Coast", img: fj("coral-4"), x: 90, y: 287 },
      { name: "Pacific Harbour", img: fj("coral-5"), x: 130, y: 291 },
      { name: "Suva", img: fj("coral-6"), x: 177, y: 274 },
    ],
  },
  {
    key: "routes.fiji.taveuni",
    stops: [
      { name: "Savusavu", img: fj("taveuni-1"), x: 290, y: 97 },
      { name: "Rainbow Reef", img: fj("taveuni-2"), x: 359, y: 119 },
      { name: "180th Meridian", img: fj("taveuni-3"), x: 372, y: 99 },
      { name: "Tavoro Waterfalls", img: fj("taveuni-4"), x: 390, y: 101 },
      { name: "Lavena Coastal Walk", img: fj("taveuni-5"), x: 387, y: 109 },
    ],
  },
];
