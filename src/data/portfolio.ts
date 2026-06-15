import type { PortfolioProject } from "@/types";
import { images } from "./images";

export const portfolioProjects: PortfolioProject[] = [
  {
    slug: "harbor-villa-residence",
    title: "Harbor Villa Residence",
    location: "Bay City Waterfront",
    category: "Villa",
    status: "Completed",
    year: "2022",
    size: "6,200 sq ft",
    image: images.portfolioHarborVilla,
    gallery: [
      images.portfolioHarborVilla,
      images.interiorLivingRoom,
      images.interiorKitchen,
      images.propertyWaterfront,
    ],
    excerpt:
      "A five-bedroom waterfront villa with a cantilevered upper floor and full-height glazing toward the harbour.",
    description:
      "Harbor Villa Residence sits on a rare double waterfront lot, designed around uninterrupted views of the bay. The brief called for a home that felt expansive without losing privacy from the street — solved with a cantilevered upper level, deep roof overhangs, and a sunken courtyard garden. Interiors use warm timber and honed stone to balance the cool, glassy exterior, while a rooftop terrace and infinity-edge pool complete the entertaining spaces.",
    client: "Private Client",
    architect: "Studio Marrow & Pine",
  },
  {
    slug: "meridian-tower",
    title: "Meridian Tower",
    location: "Downtown Financial District",
    category: "Apartment",
    status: "Ongoing",
    year: "Est. 2027",
    size: "42 residences",
    image: images.portfolioMeridianTower,
    gallery: [
      images.portfolioMeridianTower,
      images.constructionSite,
      images.blueprintReview,
      images.propertyDowntownLoft,
    ],
    excerpt:
      "A 28-storey residential tower bringing 42 one- to three-bedroom homes to the financial district skyline.",
    description:
      "Meridian Tower is our largest residential development to date — a 28-storey tower replacing a surface parking lot with 42 light-filled homes, ground-floor retail, and a resident amenity floor with co-working space, gym, and rooftop garden. The faceted glass facade is designed to reduce solar gain while maximising skyline views, and the building targets a top-tier sustainability certification on completion.",
    client: "Meridian Holdings LLC",
    architect: "Vance & Okafor Architecture",
  },
  {
    slug: "cedar-house",
    title: "Cedar House",
    location: "Hillcrest Heights",
    category: "Townhouse",
    status: "Completed",
    year: "2021",
    size: "3,400 sq ft",
    image: images.portfolioCedarHouse,
    gallery: [
      images.portfolioCedarHouse,
      images.interiorBedroom,
      images.interiorHomeOffice,
      images.aboutMission,
    ],
    excerpt:
      "A four-unit townhouse row built into a sloped hillside lot, each home with its own garden terrace.",
    description:
      "Cedar House reimagines a steep, previously unbuildable hillside lot as four staggered townhomes, each stepping back from the street to preserve neighbouring sightlines and capture afternoon light. Generous garden terraces, dual-aspect living areas, and integrated storage make the most of compact footprints without feeling tight.",
    client: "Hillcrest Residential Partners",
    architect: "In-house Design Studio",
  },
  {
    slug: "azure-apartments",
    title: "Azure Apartments",
    location: "Marina District",
    category: "Apartment",
    status: "Completed",
    year: "2020",
    size: "64 units",
    image: images.portfolioAzureApartments,
    gallery: [
      images.portfolioAzureApartments,
      images.propertyDowntownLoft,
      images.interiorLivingRoom,
      images.propertySkylinePenthouse,
    ],
    excerpt:
      "A 64-unit mid-rise with a landscaped internal courtyard and direct marina access.",
    description:
      "Azure Apartments wraps 64 homes around a quiet, planted internal courtyard, shielding residents from the busy marina-front street while keeping ground-floor cafés and a bike workshop facing outward. Unit layouts prioritise cross-ventilation and storage — two details residents consistently rank highest in post-occupancy surveys.",
    client: "Marina Frontage Trust",
    architect: "Vance & Okafor Architecture",
  },
  {
    slug: "ridgeline-estates",
    title: "Ridgeline Estates",
    location: "Northridge Hills",
    category: "Villa",
    status: "Available",
    year: "2023",
    size: "8 villa plots",
    image: images.portfolioRidgeline,
    gallery: [
      images.portfolioRidgeline,
      images.propertyGardenTownhouse,
      images.interiorLivingRoom,
      images.aboutMain,
    ],
    excerpt:
      "Eight architecturally matched villas set across a terraced ridge with private gardens and shared trails.",
    description:
      "Ridgeline Estates is a collection of eight villas arranged along a gently terraced ridge, each oriented to frame a different aspect of the valley below. A shared network of walking trails and a communal orchard connect the homes without compromising privacy. Three villas remain available, with interior finishes selectable from three curated palettes.",
    client: "Ridgeline Land Co.",
    architect: "Studio Marrow & Pine",
  },
  {
    slug: "lumen-lofts",
    title: "Lumen Lofts",
    location: "Arts District",
    category: "Apartment",
    status: "Ongoing",
    year: "Est. 2026",
    size: "30 loft units",
    image: images.portfolioLumenLofts,
    gallery: [
      images.portfolioLumenLofts,
      images.constructionSite,
      images.interiorHomeOffice,
      images.blueprintReview,
    ],
    excerpt:
      "An adaptive-reuse warehouse conversion delivering 30 double-height loft apartments.",
    description:
      "Lumen Lofts adapts a 1940s textile warehouse into 30 double-height loft apartments, retaining the original steel trusses, brick facade, and sawtooth skylights. New mezzanine levels and high-performance glazing bring the building up to modern living standards while preserving the character that made the structure worth saving in the first place.",
    client: "Arts District Renewal Group",
    architect: "In-house Design Studio",
  },
  {
    slug: "palm-court-residences",
    title: "Palm Court Residences",
    location: "Palm Cove",
    category: "Villa",
    status: "Completed",
    year: "2019",
    size: "5,100 sq ft",
    image: images.portfolioPalmCourt,
    gallery: [
      images.portfolioPalmCourt,
      images.propertyHillside,
      images.interiorKitchen,
      images.familyMoveIn,
    ],
    excerpt:
      "A resort-style family villa organised around a central courtyard pool.",
    description:
      "Palm Court Residences was designed for multi-generational living, with separate guest and primary wings linked by a covered breezeway and centred on a courtyard pool. Deep verandas, cross-breeze orientation, and locally sourced stone keep the home comfortable through long, warm summers without heavy reliance on air conditioning.",
    client: "Private Client",
    architect: "Studio Marrow & Pine",
  },
  {
    slug: "granite-offices",
    title: "Granite Offices",
    location: "Financial District",
    category: "Office",
    status: "Completed",
    year: "2018",
    size: "12 floors",
    image: images.portfolioGraniteOffices,
    gallery: [
      images.portfolioGraniteOffices,
      images.aboutOffice,
      images.aboutTeamMeeting,
      images.meetingHandshake,
    ],
    excerpt:
      "A 12-storey boutique office building with a stone-clad podium and flexible upper-floor plates.",
    description:
      "Granite Offices brought a long-vacant corner site back into use with a 12-storey building designed for small and mid-sized firms — flexible floor plates, abundant natural light, and a stone-clad podium that anchors the building to its streetscape. The project remains fully leased, with a waitlist for available suites.",
    client: "Granite Corner Holdings",
    architect: "Vance & Okafor Architecture",
  },
];

export function getPortfolioProject(slug: string) {
  return portfolioProjects.find((project) => project.slug === slug);
}
