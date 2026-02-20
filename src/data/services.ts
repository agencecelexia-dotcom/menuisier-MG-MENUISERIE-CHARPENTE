import { Service } from "@/lib/types";

export const services: Service[] = [
  {
    id: 'svc-001',
    slug: 'menuiserie',
    title: 'Menuiserie Sur Mesure',
    description: 'Portes, fenêtres, parquets, cuisines, agencements — toute la menuiserie bois',
    longDescription: "Michel conçoit et fabrique tous vos ouvrages de menuiserie bois : portes intérieures et extérieures, fenêtres, parquets, cuisines équipées, placards et meubles sur mesure. Chaque pièce est taillée dans des bois sélectionnés avec soin, assemblée et posée avec le souci du détail qui caractérise le travail artisanal. Du choix des essences à la finition, chaque étape est maîtrisée pour un résultat durable et esthétique.",
    icon: 'ChefHat',
    image: '/images/services/cuisine-moderne.jpg',
    features: ['Portes & fenêtres bois', 'Cuisines équipées', 'Parquets posés', 'Placards & rangements', 'Mobilier sur mesure', 'Finitions soignées'],
  },
  {
    id: 'svc-002',
    slug: 'charpente',
    title: 'Charpente & Structure Bois',
    description: 'Charpentes traditionnelles et modernes, ossatures bois, pergolas',
    longDescription: "MG Menuiserie Charpente réalise toutes vos charpentes bois : charpente traditionnelle, fermettes, ossature bois, charpente de véranda, pergola et structure extérieure. Michel maîtrise les techniques de taille et d'assemblage bois pour garantir des structures solides, durables et esthétiques. Chaque chantier fait l'objet d'une étude personnalisée pour respecter les contraintes architecturales et les règles de l'art.",
    icon: 'LayoutGrid',
    image: '/images/services/escalier-bois.jpg',
    features: ['Charpente traditionnelle', 'Ossature bois', 'Pergolas & carports', 'Vérandas bois', 'Structures couvertes', 'Taille & assemblage'],
  },
  {
    id: 'svc-003',
    slug: 'escaliers-agencements',
    title: 'Escaliers & Agencements',
    description: 'Escaliers design, dressings, bibliothèques, bureaux et terrasses bois',
    longDescription: "Spécialiste des escaliers en bois massif et des agencements intérieurs, Michel crée des pièces uniques qui valorisent votre habitat. Escaliers droits, hélicoïdaux ou à deux volées, dressings sur mesure, bibliothèques intégrées, bureaux personnalisés et terrasses bois extérieures — chaque projet est conçu pour allier fonctionnalité et élégance. Des matériaux de qualité, un soin particulier pour les finitions.",
    icon: 'Hammer',
    image: '/images/services/dressing-lumineux.jpg',
    features: ['Escaliers bois massif', 'Dressings modulables', 'Bibliothèques intégrées', 'Bureaux sur mesure', 'Terrasses bois', 'Agencements complets'],
  },
];
