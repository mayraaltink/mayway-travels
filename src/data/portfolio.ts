// Portfolio-projecten: hier voeg je video's en content toe of pas je ze aan.
// - featured: video's voor bedrijven (For Brands toont ze allemaal, liefst 5)
// - home: true → deze video staat ook op de homepagina (kies er 3)
// - more: overige content (3 à 4)
// - more: twee blokken rechts naast de YouTube-video (For Brands), linken naar Instagram;
//   omslagfoto (cover) liefst liggend of vierkant, wordt passend bijgesneden
// - photoProjects: staat momenteel niet op de site (bewaard voor later)
// - cover: bestandsnaam in public/images/portfolio/ (staand 9:16 voor video's, 4:5 voor overige content)
// - video (optioneel): bestandsnaam in public/videos/portfolio/ (mp4). Dan speelt de kaart af als een Reel
//   (vanzelf, zonder geluid; tik voor geluid). Zonder video linkt de kaart naar Instagram.
// - views (optioneel): aantal weergaven, rechts op de kaart zoals bij Reels, bijv. '12,4K' of '1,2M'

export type FeaturedProject = {
  brand: string;
  title: string;
  href: string;
  cover: string;
  video?: string;
  views?: string;
  home?: boolean;
};

export type MoreProject = {
  type: 'video' | 'photos';
  href: string;
  cover: string;
  video?: string;
  views?: string;
  // optioneel: merk + titel linksonder op het blokje
  // title: één tekst voor beide talen, of { nl: '...', en: '...' } als de titel per taal verschilt
  brand?: string;
  title?: string | { nl: string; en: string };
  // optioneel: extra CSS voor de omslagfoto, bijv. inzoomen zodat tekst in de video op dezelfde hoogte staat als bij de andere
  coverStyle?: string;
};

export const featured: FeaturedProject[] = [
  // volgorde: AJ Hackett → Island hopping → Pure Milford (deze drie op de homepagina), daarna Mojo Surf
  { brand: 'AJ Hackett', title: 'Face your fears', href: 'https://www.instagram.com/p/DZfxVNqNaAi/', cover: 'aj-hackett.jpg', video: 'aj-hackett.mp4', views: '68,9K', home: true },
  // Eigen content voor mijn persoonlijke Instagram
  { brand: '@mayraaltink', title: 'Next stop: Nusa paradise', href: 'https://www.instagram.com/mayraaltink/', cover: 'boot-drone.jpg', video: 'boot-drone.mp4', views: '24,8K', home: true },
  { brand: 'Pure Milford', title: "Into New Zealand's fjords", href: 'https://www.instagram.com/p/DZZD31-xcip/', cover: 'pure-milford.jpg', video: 'pure-milford.mp4', views: '15,8K', home: true },
  { brand: 'Mojo Surf', title: 'Learn to surf week', href: 'https://www.instagram.com/p/DVnsul6EX6v/', cover: 'mojo-surf.jpg', video: 'mojo-surf.mp4', views: '36,2K' },
];

export const more: MoreProject[] = [
  // TikTok: Vital Acne Instituut (voedselintolerantie testen)
  { type: 'video', href: 'https://www.tiktok.com/@mayraxaltink/video/7709974205395143968', cover: 'intolerantie.jpg', views: '354K', brand: 'Vital Acne Instituut', title: { nl: 'Voedselintolerantie testen', en: 'Testing food intolerances' },
    // ingezoomd (1,22×) zodat de tekst in de video ongeveer even groot is als bij de pannenkoekenboot,
    // en zo gericht (41% van boven) dat hij ook op dezelfde hoogte staat (±19% van boven)
    coverStyle: 'transform: scale(1.22); transform-origin: 50% 41%' },
  // TikTok: De Pannenkoekenboot Amsterdam
  { type: 'video', href: 'https://www.tiktok.com/@mayraxaltink/video/7710660991968693537', cover: 'pannenkoek.jpg', views: '32,5K', brand: 'De Pannenkoekenboot', title: { nl: 'Hotspot van Amsterdam', en: "Amsterdam's hotspot" } },
];

// Grote liggende video bij "Meer projecten" (For Brands), over de volle breedte boven de blokjes. Eigen bestand, 1080p.
export const bigVideo = { video: 'hagiang.mp4', cover: 'hagiang.jpg', brand: "Mama's Homestay", title: 'Ha Giang: 4 days looped', views: '37K' };

export type PhotoProject = {
  brand?: string;
  location: { nl: string; en: string };
  href?: string;
  images: string[];
};

export const photoProjects: PhotoProject[] = [
  {
    brand: 'Jungle Trekking',
    location: { nl: 'Sumatra · Indonesië', en: 'Sumatra · Indonesia' },
    href: 'https://www.instagram.com/sumatraorangutantrekking/',
    images: ['indonesia/monkey-sit.jpg', 'indonesia/jungle.jpg', 'indonesia/monkey-stand.jpg', 'indonesia/jungle-man.jpg'],
  },
  {
    location: { nl: 'Marokko', en: 'Morocco' },
    images: ['marokko/street.jpg', 'marokko/marktstreet.jpg'],
  },
];
