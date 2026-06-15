import type { Testimonial } from "@/types";
import { images } from "./images";

export const testimonials: Testimonial[] = [
  {
    id: "ana-suarez",
    name: "Ana Suárez",
    role: "Homeowner, Harbor Villa Residence",
    location: "Bay City",
    quote:
      "From the first walkthrough to the final handover, the team treated our home like it was their own project. Every question was answered the same day, and the finished house matched the renderings down to the cabinet hardware.",
    rating: 5,
    image: images.personAna,
  },
  {
    id: "daniel-okafor",
    name: "Daniel Okafor",
    role: "Investor, Meridian Tower",
    location: "Downtown",
    quote:
      "I've worked with several developers on pre-construction purchases, and the level of reporting here is genuinely different. Monthly construction updates, transparent budget tracking — it made a long-distance investment feel manageable.",
    rating: 5,
    image: images.personDaniel,
  },
  {
    id: "mei-lin",
    name: "Mei Lin",
    role: "Tenant, Azure Apartments",
    location: "Marina District",
    quote:
      "Maintenance requests get handled within a day, sometimes hours. After renting in three other buildings, the difference in how this property is managed is the main reason I renewed my lease.",
    rating: 5,
    image: images.personMei,
  },
  {
    id: "jonas-weber",
    name: "Jonas Weber",
    role: "Buyer, Ridgeline Estates",
    location: "Northridge Hills",
    quote:
      "We were nervous about buying a villa on a hillside lot, but the structural and drainage detailing they walked us through put those concerns to rest immediately. Two years in, the home has performed exactly as promised.",
    rating: 5,
    image: images.personJonas,
  },
  {
    id: "priya-nair",
    name: "Priya Nair",
    role: "Business Owner, Granite Offices",
    location: "Financial District",
    quote:
      "We leased our office before the building was finished based on the floor plans alone — a leap of faith that paid off. The finished space is better than the renderings, and the building management has been responsive from day one.",
    rating: 4,
    image: images.personPriya,
  },
  {
    id: "omar-haddad",
    name: "Omar Haddad",
    role: "Homeowner, Cedar House",
    location: "Hillcrest Heights",
    quote:
      "The terraced design on our row of townhouses sounded great on paper, but living with it has exceeded expectations — every unit gets its own private outdoor space, and the noise separation between homes is excellent.",
    rating: 5,
    image: images.personOmar,
  },
];
