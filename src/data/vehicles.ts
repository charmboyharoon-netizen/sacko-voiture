/**
 * INVENTAIRE DE DÉMONSTRATION
 * ---------------------------------------------------------------------------
 * Toutes les annonces ci-dessous (modèles, prix, kilométrages, photos,
 * spécifications) sont des EXEMPLES pour illustrer le site. Ce ne sont pas des
 * véhicules réellement disponibles chez Sacko Voiture. Remplacez ce tableau par
 * le vrai stock du concessionnaire (photos dans /public/cars).
 */

export type BodyCategory = "SUV" | "Berline" | "Compacte" | "Familial" | "Pick-up" | "Luxe";
export type Fuel = "Essence" | "Diesel" | "Hybride";
export type Transmission = "Automatique" | "Manuelle";

export interface Vehicle {
  slug: string;
  brand: string;
  model: string;
  year: number;
  price: number; // GNF
  mileage: number; // km
  fuel: Fuel;
  transmission: Transmission;
  engine: string;
  category: BodyCategory;
  importCountry: string;
  exteriorColor: string;
  interior: string;
  seats: number;
  drive: string;
  description: string;
  features: string[];
  images: string[];
  featured?: boolean;
  imported?: boolean;
}

const img = (id: string) => `/cars/${id}.jpg`;

export const vehicles: Vehicle[] = [
  {
    slug: "toyota-rav4-2018",
    brand: "Toyota",
    model: "RAV4",
    year: 2018,
    price: 145_000_000,
    mileage: 78_000,
    fuel: "Essence",
    transmission: "Automatique",
    engine: "2.5L 4 cylindres",
    category: "SUV",
    importCountry: "États-Unis",
    exteriorColor: "Blanc nacré",
    interior: "Sellerie tissu gris, volant multifonction, écran tactile central.",
    seats: 5,
    drive: "Transmission intégrale",
    description:
      "SUV polyvalent et confortable, apprécié pour sa robustesse et sa position de conduite haute. Idéal pour la ville comme pour les longs trajets en famille.",
    features: ["Climatisation automatique", "Caméra de recul", "Bluetooth", "Régulateur de vitesse", "Jantes alliage"],
    images: [img("16646416"), img("16646415"), img("33145484"), img("6207470")],
    featured: true,
    imported: true,
  },
  {
    slug: "mercedes-benz-c300-2016",
    brand: "Mercedes-Benz",
    model: "C300",
    year: 2016,
    price: 225_000_000,
    mileage: 69_000,
    fuel: "Essence",
    transmission: "Automatique",
    engine: "2.0L turbo",
    category: "Luxe",
    importCountry: "Allemagne",
    exteriorColor: "Noir obsidienne",
    interior: "Intérieur cuir noir, éclairage d'ambiance, système multimédia COMAND.",
    seats: 5,
    drive: "Propulsion",
    description:
      "Berline premium au style intemporel : confort de roulage, finition soignée et image prestigieuse. Un choix élégant pour les professionnels exigeants.",
    features: ["Sièges cuir", "Toit ouvrant", "Navigation GPS", "Capteurs de stationnement", "Phares LED"],
    images: [img("10638649"), img("31040120"), img("35417660"), img("20123633")],
    featured: true,
    imported: true,
  },
  {
    slug: "bmw-x5-2016",
    brand: "BMW",
    model: "X5",
    year: 2016,
    price: 280_000_000,
    mileage: 98_000,
    fuel: "Diesel",
    transmission: "Automatique",
    engine: "3.0L 6 cylindres diesel",
    category: "Luxe",
    importCountry: "Allemagne",
    exteriorColor: "Blanc alpin",
    interior: "Cuir beige, tableau de bord numérique, ambiance haut de gamme.",
    seats: 5,
    drive: "xDrive (4 roues motrices)",
    description:
      "SUV de luxe puissant et raffiné, alliant performances sur route et capacités tout-terrain. Un véhicule statutaire pour ceux qui veulent le meilleur.",
    features: ["Cuir", "Toit panoramique", "Système audio premium", "Caméra 360°", "Hayon électrique"],
    images: [img("12532746"), img("10555130"), img("12066287"), img("19477337")],
    featured: true,
    imported: true,
  },
  {
    slug: "toyota-hilux-2017",
    brand: "Toyota",
    model: "Hilux",
    year: 2017,
    price: 165_000_000,
    mileage: 112_000,
    fuel: "Diesel",
    transmission: "Manuelle",
    engine: "2.4L diesel",
    category: "Pick-up",
    importCountry: "Japon",
    exteriorColor: "Bleu métallisé",
    interior: "Habitacle simple et fonctionnel, sièges tissu résistants.",
    seats: 5,
    drive: "4x4 enclenchable",
    description:
      "Pick-up robuste conçu pour le travail et les pistes : grande capacité de chargement, fiabilité reconnue et excellente garde au sol.",
    features: ["4x4", "Benne renforcée", "Climatisation", "Prise 12V", "Crochet d'attelage"],
    images: [img("12021856"), img("12021863"), img("15643000"), img("6207470")],
    imported: true,
  },
  {
    slug: "hyundai-tucson-2017",
    brand: "Hyundai",
    model: "Tucson",
    year: 2017,
    price: 120_000_000,
    mileage: 64_000,
    fuel: "Essence",
    transmission: "Automatique",
    engine: "2.0L 4 cylindres",
    category: "SUV",
    importCountry: "Corée du Sud",
    exteriorColor: "Blanc",
    interior: "Sellerie tissu noir, écran 7 pouces, commandes au volant.",
    seats: 5,
    drive: "Traction avant",
    description:
      "SUV compact moderne, bien équipé et agréable à conduire. Excellent rapport équipement/prix pour un usage quotidien en ville.",
    features: ["Écran tactile", "Caméra de recul", "Bluetooth", "Climatisation", "Aide au stationnement"],
    images: [img("16154326"), img("33145484"), img("16586234"), img("19477337")],
    featured: true,
    imported: true,
  },
  {
    slug: "kia-sportage-2018",
    brand: "Kia",
    model: "Sportage",
    year: 2018,
    price: 128_000_000,
    mileage: 71_000,
    fuel: "Diesel",
    transmission: "Automatique",
    engine: "2.0L diesel",
    category: "SUV",
    importCountry: "Corée du Sud",
    exteriorColor: "Gris anthracite",
    interior: "Tissu et simili cuir, design sportif, bon volume de coffre.",
    seats: 5,
    drive: "Traction avant",
    description:
      "SUV au design affirmé, économique en carburant grâce à sa motorisation diesel. Confortable, spacieux et facile à vivre.",
    features: ["Régulateur de vitesse", "Climatisation bizone", "Bluetooth", "Jantes alliage", "Feux LED"],
    images: [img("16586234"), img("16646415"), img("33145484"), img("6207470")],
    imported: true,
  },
  {
    slug: "kia-picanto-2017",
    brand: "Kia",
    model: "Picanto",
    year: 2017,
    price: 48_000_000,
    mileage: 54_000,
    fuel: "Essence",
    transmission: "Manuelle",
    engine: "1.0L 3 cylindres",
    category: "Compacte",
    importCountry: "Corée du Sud",
    exteriorColor: "Blanc",
    interior: "Habitacle simple, sièges tissu, bonne visibilité.",
    seats: 5,
    drive: "Traction avant",
    description:
      "Citadine économique et maniable, parfaite pour circuler dans Conakry et se garer facilement, avec une faible consommation.",
    features: ["Climatisation", "Direction assistée", "Radio USB/Bluetooth", "Vitres électriques"],
    images: [img("20475010"), img("20475023"), img("20475072"), img("7290410")],
    imported: true,
  },
  {
    slug: "chevrolet-spark-2016",
    brand: "Chevrolet",
    model: "Spark",
    year: 2016,
    price: 45_000_000,
    mileage: 62_000,
    fuel: "Essence",
    transmission: "Automatique",
    engine: "1.2L 4 cylindres",
    category: "Compacte",
    importCountry: "Corée du Sud",
    exteriorColor: "Bleu océan",
    interior: "Tissu bicolore, écran tactile compact.",
    seats: 4,
    drive: "Traction avant",
    description:
      "Petite voiture dynamique et économique, idéale pour un premier véhicule ou un usage urbain au quotidien à petit budget.",
    features: ["Boîte automatique", "Écran tactile", "Bluetooth", "Climatisation"],
    images: [img("17078606"), img("14436192"), img("7290410"), img("19477337")],
    imported: true,
  },
  {
    slug: "chevrolet-malibu-2016",
    brand: "Chevrolet",
    model: "Malibu",
    year: 2016,
    price: 78_000_000,
    mileage: 91_000,
    fuel: "Essence",
    transmission: "Automatique",
    engine: "2.0L turbo",
    category: "Berline",
    importCountry: "États-Unis",
    exteriorColor: "Noir",
    interior: "Intérieur spacieux, tissu confortable, grand coffre.",
    seats: 5,
    drive: "Traction avant",
    description:
      "Berline américaine spacieuse et confortable, agréable sur longs trajets avec un grand volume de coffre.",
    features: ["Climatisation automatique", "Caméra de recul", "Bluetooth", "Sièges réglables électriquement"],
    images: [img("15264156"), img("35628774"), img("9460614"), img("6207470")],
    imported: true,
  },
  {
    slug: "chevrolet-tahoe-2015",
    brand: "Chevrolet",
    model: "Tahoe",
    year: 2015,
    price: 210_000_000,
    mileage: 120_000,
    fuel: "Essence",
    transmission: "Automatique",
    engine: "5.3L V8",
    category: "Familial",
    importCountry: "États-Unis",
    exteriorColor: "Blanc",
    interior: "Trois rangées de sièges, grand espace de chargement.",
    seats: 7,
    drive: "4x4",
    description:
      "Grand SUV 7 places pour les familles nombreuses : espace généreux, motorisation V8 puissante et confort de roulage exceptionnel.",
    features: ["7 places", "4x4", "Climatisation 3 zones", "Écran tactile", "Hayon électrique"],
    images: [img("38815354"), img("16646416"), img("33145484"), img("19477337")],
    imported: true,
  },
  {
    slug: "toyota-corolla-2016",
    brand: "Toyota",
    model: "Corolla",
    year: 2016,
    price: 85_000_000,
    mileage: 96_000,
    fuel: "Essence",
    transmission: "Automatique",
    engine: "1.8L 4 cylindres",
    category: "Berline",
    importCountry: "Japon",
    exteriorColor: "Blanc",
    interior: "Tissu clair, tableau de bord simple et fiable.",
    seats: 5,
    drive: "Traction avant",
    description:
      "La berline de référence : fiable, économique et facile à entretenir. Un choix sûr pour tous les budgets.",
    features: ["Climatisation", "Bluetooth", "Caméra de recul", "Vitres électriques"],
    images: [img("13936547"), img("33375071"), img("34562593"), img("6207470")],
    featured: true,
    imported: true,
  },
  {
    slug: "hyundai-elantra-2016",
    brand: "Hyundai",
    model: "Elantra",
    year: 2016,
    price: 72_000_000,
    mileage: 88_000,
    fuel: "Essence",
    transmission: "Automatique",
    engine: "2.0L 4 cylindres",
    category: "Berline",
    importCountry: "Corée du Sud",
    exteriorColor: "Noir",
    interior: "Sellerie tissu, console moderne, bon espace aux places arrière.",
    seats: 5,
    drive: "Traction avant",
    description:
      "Berline élégante au design moderne, bien équipée et économique : un excellent compromis entre style et budget.",
    features: ["Écran tactile", "Bluetooth", "Climatisation", "Régulateur de vitesse"],
    images: [img("35628774"), img("9460614"), img("15264156"), img("19477337")],
    imported: true,
  },
  {
    slug: "nissan-sentra-2017",
    brand: "Nissan",
    model: "Sentra",
    year: 2017,
    price: 70_000_000,
    mileage: 83_000,
    fuel: "Essence",
    transmission: "Automatique",
    engine: "1.8L 4 cylindres",
    category: "Berline",
    importCountry: "États-Unis",
    exteriorColor: "Gris argent",
    interior: "Tissu confortable, espace généreux pour les passagers.",
    seats: 5,
    drive: "Traction avant",
    description:
      "Berline compacte confortable et économique, appréciée pour son habitabilité et son coût d'usage raisonnable.",
    features: ["Climatisation", "Bluetooth", "Caméra de recul", "Entrée sans clé"],
    images: [img("33375071"), img("13936547"), img("34562593"), img("6207470")],
    imported: true,
  },
  {
    slug: "nissan-qashqai-2016",
    brand: "Nissan",
    model: "Qashqai",
    year: 2016,
    price: 95_000_000,
    mileage: 79_000,
    fuel: "Essence",
    transmission: "Automatique",
    engine: "2.0L 4 cylindres",
    category: "SUV",
    importCountry: "Japon",
    exteriorColor: "Blanc perle",
    interior: "Tissu, toit panoramique, commandes intuitives.",
    seats: 5,
    drive: "Traction avant",
    description:
      "Crossover urbain polyvalent, confortable et facile à conduire, avec une bonne position de conduite et un coffre pratique.",
    features: ["Toit panoramique", "Caméra de recul", "Bluetooth", "Climatisation automatique"],
    images: [img("16646415"), img("33145484"), img("16586234"), img("19477337")],
    imported: true,
  },
  {
    slug: "honda-cr-v-2017",
    brand: "Honda",
    model: "CR-V",
    year: 2017,
    price: 135_000_000,
    mileage: 68_000,
    fuel: "Essence",
    transmission: "Automatique",
    engine: "1.5L turbo",
    category: "SUV",
    importCountry: "États-Unis",
    exteriorColor: "Gris métallisé",
    interior: "Tissu premium, grand espace de rangement, écran tactile.",
    seats: 5,
    drive: "Transmission intégrale",
    description:
      "SUV familial spacieux et fiable, reconnu pour sa qualité de fabrication, sa sobriété et son confort sur toutes les routes.",
    features: ["Transmission intégrale", "Caméra de recul", "Bluetooth", "Régulateur adaptatif"],
    images: [img("16646416"), img("16586234"), img("16154326"), img("6207470")],
    imported: true,
  },
  {
    slug: "honda-civic-2016",
    brand: "Honda",
    model: "Civic",
    year: 2016,
    price: 80_000_000,
    mileage: 80_000,
    fuel: "Essence",
    transmission: "Automatique",
    engine: "1.8L 4 cylindres",
    category: "Berline",
    importCountry: "Japon",
    exteriorColor: "Blanc",
    interior: "Intérieur sportif, sièges tissu, bonne ergonomie.",
    seats: 5,
    drive: "Traction avant",
    description:
      "Berline dynamique et fiable, au design sportif. Consommation maîtrisée et plaisir de conduite au quotidien.",
    features: ["Écran tactile", "Caméra de recul", "Bluetooth", "Climatisation"],
    images: [img("34562593"), img("13936547"), img("9460614"), img("19477337")],
    imported: true,
  },
  {
    slug: "hyundai-santa-fe-2016",
    brand: "Hyundai",
    model: "Santa Fe",
    year: 2016,
    price: 138_000_000,
    mileage: 105_000,
    fuel: "Diesel",
    transmission: "Automatique",
    engine: "2.2L diesel",
    category: "Familial",
    importCountry: "Corée du Sud",
    exteriorColor: "Blanc",
    interior: "Trois rangées de sièges, bon volume de chargement.",
    seats: 7,
    drive: "Transmission intégrale",
    description:
      "SUV familial 7 places, confortable et économique en diesel. Parfait pour les grandes familles et les longs déplacements.",
    features: ["7 places", "Climatisation arrière", "Caméra de recul", "Bluetooth", "Jantes alliage"],
    images: [img("33145484"), img("16154326"), img("16586234"), img("6207470")],
    imported: true,
  },
];

export const brands = Array.from(new Set(vehicles.map((v) => v.brand))).sort();
export const categories: BodyCategory[] = ["SUV", "Berline", "Compacte", "Familial", "Pick-up", "Luxe"];
export const fuels: Fuel[] = ["Essence", "Diesel", "Hybride"];
export const transmissions: Transmission[] = ["Automatique", "Manuelle"];

export function getVehicle(slug: string): Vehicle | undefined {
  return vehicles.find((v) => v.slug === slug);
}

export function vehicleLabel(v: Vehicle): string {
  return `${v.brand} ${v.model} ${v.year}`;
}

export function relatedVehicles(v: Vehicle, count = 3): Vehicle[] {
  return vehicles
    .filter((o) => o.slug !== v.slug)
    .sort((a, b) => Number(b.category === v.category) - Number(a.category === v.category) || Number(b.brand === v.brand) - Number(a.brand === v.brand))
    .slice(0, count);
}
