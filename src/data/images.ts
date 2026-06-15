// ============================================================================
// Centralised image catalogue.
//
// All imagery is sourced from Unsplash for development/preview purposes.
// Before shipping to production, swap these for licensed photography of the
// actual portfolio — every reference lives in this single file so that's a
// one-file job.
// ============================================================================

const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?q=80&w=${w}&auto=format&fit=crop`;

export const images = {
  // Hero & atmosphere
  heroHome: u("photo-1512917774080-9991f1c4c750", 2000),
  heroAbout: u("photo-1600596542815-ffad4c1539a9", 2000),
  heroPortfolio: u("photo-1502672260266-1c1ef2d93688", 2000),
  heroProperties: u("photo-1600585154340-be6161a56a0c", 2000),
  // heroServices removed when Services section was deleted
  heroBlog: u("photo-1493809842364-78817add7ffb", 2000),
  heroTestimonials: u("photo-1556909212-d5b65c0e6b6e", 2000),
  heroContact: u("photo-1605276374104-dee2a0ed3cd0", 2000),

  // About
  aboutMain: u("photo-1600596542815-ffad4c1539a9"),
  aboutMission: u("photo-1571055107559-3e67626fa8be"),
  aboutTeamMeeting: u("photo-1497366216548-37526070297c"),
  aboutOffice: u("photo-1486406146926-c627a92ad1ab"),

  // Portfolio projects
  portfolioHarborVilla: u("photo-1512917774080-9991f1c4c750"),
  portfolioMeridianTower: u("photo-1580587771525-78b9dba3b914"),
  portfolioCedarHouse: u("photo-1564013799919-ab600027ffc6"),
  portfolioAzureApartments: u("photo-1545324418-cc1a3fa10c00"),
  portfolioRidgeline: u("photo-1599809275671-b5942cabc7a2"),
  portfolioLumenLofts: u("photo-1560448204-e02f11c3d0e2"),
  portfolioPalmCourt: u("photo-1505843513577-22bb7d21e455"),
  portfolioGraniteOffices: u("photo-1567496898669-ee935f5f647a"),

  // Property listing photos
  propertyHillside: u("photo-1502672260266-1c1ef2d93688"),
  propertyWaterfront: u("photo-1600585154340-be6161a56a0c"),
  propertyDowntownLoft: u("photo-1600607687939-ce8a6c25118c"),
  propertyGardenTownhouse: u("photo-1582268611958-ebfd161ef9cf"),
  propertySkylinePenthouse: u("photo-1573164713988-8665fc963095"),
  propertyOakStreet: u("photo-1605276374104-dee2a0ed3cd0"),

  // Interiors used across gallery sets
  interiorLivingRoom: u("photo-1493809842364-78817add7ffb"),
  interiorKitchen: u("photo-1556909212-d5b65c0e6b6e"),
  interiorBedroom: u("photo-1564013799919-ab600027ffc6"),
  interiorHomeOffice: u("photo-1573164713988-8665fc963095"),

  // People & process
  meetingHandshake: u("photo-1560518883-ce09059eeffa"),
  constructionSite: u("photo-1448630360428-65456885c650"),
  blueprintReview: u("photo-1541888946425-d81bb19240f5"),
  familyMoveIn: u("photo-1556912172-45b7abe8b7e1"),

  // Blog
  blogFirstTimeBuyers: u("photo-1497366216548-37526070297c"),
  blogDecorTrends: u("photo-1556909212-d5b65c0e6b6e"),
  blogInvestment: u("photo-1486406146926-c627a92ad1ab"),
  blogSustainable: u("photo-1582268611958-ebfd161ef9cf"),
  blogMarketOutlook: u("photo-1567496898669-ee935f5f647a"),
  blogRenovation: u("photo-1600607687939-ce8a6c25118c"),

  // Testimonials / agents
  personAna: u("photo-1494790108377-be9c29b29330", 400),
  personDaniel: u("photo-1507003211169-0a1dd7228f2d", 400),
  personMei: u("photo-1573496359142-b8d87734a5a2", 400),
  personJonas: u("photo-1500648767791-00dcc994a43e", 400),
  personPriya: u("photo-1573497019940-1c28c88b4f3e", 400),
  personOmar: u("photo-1517841905240-472988babdf9", 400),
};
