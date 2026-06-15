import type { CompanyStat, ValueProposition } from "@/types";

export const company = {
  name: "lanthaacestate",
  legalName: "lanthaacestate Development Group",
  tagline: "Building Exceptional Spaces For Modern Living",
  founded: 2009,
  description:
    "lanthaacestate is a real estate development and investment studio shaping skylines and neighbourhoods across the region. For over fifteen years we've paired architectural ambition with disciplined delivery — turning sites into landmarks and listings into long-term value.",
  mission:
    "To design, build, and manage spaces that improve how people live and work — delivered on schedule, on budget, and built to outlast trends.",
  vision:
    "To be the most trusted name in regional real estate development, recognised for design integrity, transparent partnerships, and communities people are proud to call home.",
  email: "hello@lanthaacestate.com",
  phone: "+1 (555) 248-9100",
  phoneRaw: "+15552489100",
  address: "18 Harborview Avenue, Suite 400, Bay City, BC 90210",
  workingHours: [
    { day: "Monday – Friday", hours: "8:00 AM – 6:00 PM" },
    { day: "Saturday", hours: "9:00 AM – 2:00 PM" },
    { day: "Sunday", hours: "Closed" },
  ],
  mapEmbedSrc:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3020.654!2d-122.419!3d37.774!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80859a6d00690021%3A0x4a501367f076adff!2sSan+Francisco%2C+CA!5e0!3m2!1sen!2sus!4v1700000000000",
  social: [
    { label: "Facebook", href: "https://facebook.com" },
    { label: "Instagram", href: "https://instagram.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "X", href: "https://x.com" },
  ],
};

export const stats: CompanyStat[] = [
  { id: "properties", value: 500, suffix: "+", label: "Properties Listed" },
  { id: "projects", value: 120, suffix: "+", label: "Projects Completed" },
  { id: "clients", value: 1000, suffix: "+", label: "Satisfied Clients" },
  { id: "years", value: 15, suffix: "+", label: "Years of Experience" },
];

export const whyChooseUs: ValueProposition[] = [
  {
    title: "Trusted Investment",
    description:
      "Every project is underwritten with the same rigour we'd apply to our own capital — transparent numbers, realistic timelines, durable returns.",
    icon: "ShieldCheck",
  },
  {
    title: "Premium Locations",
    description:
      "We acquire land in growth corridors and established neighbourhoods alike, choosing sites for long-term desirability, not just today's price.",
    icon: "MapPin",
  },
  {
    title: "Quality Construction",
    description:
      "From structural engineering to finishing details, every build is held to specifications that hold up to decades of daily use.",
    icon: "HardHat",
  },
  {
    title: "Professional Management",
    description:
      "A dedicated asset and facilities team keeps every completed property performing — for residents, tenants, and owners alike.",
    icon: "Users",
  },
  {
    title: "Transparent Process",
    description:
      "Clear contracts, scheduled updates, and a single point of contact from groundbreaking to handover — no surprises along the way.",
    icon: "FileCheck2",
  },
];

export const expectations = [
  {
    title: "Fast Process Transaction",
    description:
      "Streamlined paperwork and dedicated transaction managers keep acquisitions, sales, and leases moving without unnecessary delay.",
    image: "meetingHandshake",
  },
  {
    title: "Good Quality Property",
    description:
      "Every property in our portfolio is selected and maintained to a standard that protects its value — and your experience — for years to come.",
    image: "familyMoveIn",
  },
  {
    title: "Long-Term Investment",
    description:
      "We build relationships, not transactions. Our team stays involved well past handover to help your investment perform over time.",
    image: "interiorLivingRoom",
  },
] as const;
