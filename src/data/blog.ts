import type { BlogPost } from "@/types";
import { images } from "./images";

export const blogPosts: BlogPost[] = [
  {
    slug: "ultimate-guide-first-time-homebuyers",
    title: "The Ultimate Guide to First-Time Homebuyers",
    excerpt:
      "From mortgage pre-approval to closing day, here's what to expect on the road to your first home — and how to avoid the most common missteps.",
    category: "Tips",
    author: "Lena Marsh",
    authorRole: "Senior Sales Consultant",
    date: "May 12, 2026",
    readTime: "6 min read",
    image: images.blogFirstTimeBuyers,
    content: [
      "Buying a first home is rarely just about the property — it's a sequence of decisions that compound, from how much you can comfortably borrow to which neighbourhood will still suit you in five years. Getting the order of those decisions right makes the entire process feel far less overwhelming.",
      "Start with financing before you start touring. A pre-approval letter does two things: it tells you a realistic budget, and it signals to sellers that your offer is credible. Speak with at least two lenders, since rates and fees can vary more than buyers expect, and ask specifically about how rate locks work if your search takes longer than planned.",
      "Next, separate your 'must-haves' from your 'nice-to-haves' before you fall for a kitchen. Commute time, school catchment areas, and outdoor space tend to matter more in year three than they do on a Saturday viewing. Write the list down — it's easier to stay disciplined when it's not just in your head.",
      "When you find a property, a thorough inspection is non-negotiable, even in a competitive market. Roofing, foundation, and major systems are expensive to get wrong, and a good inspector will give you language to negotiate repairs or price adjustments rather than walking away entirely.",
      "Finally, budget for the costs that arrive after the keys do: moving, immediate repairs, and the slower furnishing of a larger space than you're used to. Buyers who set aside a modest cushion for the first few months report significantly less financial stress in that transition period.",
    ],
  },
  {
    slug: "popular-home-decor-styles-2026",
    title: "Most Popular Home Decor Styles for 2026",
    excerpt:
      "Warm minimalism, tactile materials, and flexible layouts are defining how new homeowners are furnishing their spaces this year.",
    category: "News",
    author: "Priya Anand",
    authorRole: "Interior Design Partner",
    date: "April 28, 2026",
    readTime: "5 min read",
    image: images.blogDecorTrends,
    content: [
      "If there's a single thread running through interior design this year, it's warmth — a deliberate move away from the stark, all-white minimalism that dominated the last decade. Homeowners are choosing layered neutrals, natural materials, and furniture with visible texture and grain.",
      "Wood is having a moment again, but not the high-gloss veneers of the past. Expect to see raw, lightly oiled oak and walnut, often paired with rougher textiles like bouclé and linen. The contrast between a smooth painted wall and an unfinished timber shelf is doing a lot of the visual work in these rooms.",
      "Flexible layouts are also shaping furniture choices. With more people splitting time between home and office, rooms need to switch roles — a dining table that becomes a desk, a sofa that reconfigures for guests. Modular furniture isn't new, but the quality and design of modular pieces has caught up to where it no longer looks like a compromise.",
      "Colour-wise, deep, saturated tones are appearing as accent walls and cabinetry rather than whole-room statements — a forest green kitchen island, a navy bathroom vanity. These choices read as intentional rather than trend-driven, which is exactly the point: good decor in 2026 looks considered, not decorated.",
    ],
  },
  {
    slug: "home-safety-tips-every-family",
    title: "The Top Home Safety Tips for Every Family",
    excerpt:
      "A practical, room-by-room checklist for keeping your household safe — from smoke detectors to childproofing details people often miss.",
    category: "Property",
    author: "Marcus Reid",
    authorRole: "Property Management Lead",
    date: "April 9, 2026",
    readTime: "4 min read",
    image: images.familyMoveIn,
    content: [
      "Most home safety advice focuses on big-ticket items — alarms, locks, fire extinguishers — and rightly so. But a surprising number of household incidents come from smaller details that are easy to overlook once you've settled into a new place.",
      "Start with detection: smoke and carbon monoxide alarms should be tested monthly and have batteries replaced at least once a year. If your home has a garage, attached or otherwise, a carbon monoxide detector near the connecting door is essential, not optional.",
      "In the kitchen, check that your fire extinguisher is rated for grease fires (Class K or a multi-purpose ABC extinguisher) and stored somewhere accessible — not in the cabinet directly above the stove, where reaching it during a fire is hardest.",
      "For households with young children, focus on what's at their eye level and within reach: secure heavy furniture and TVs to walls, install corner guards on low coffee tables, and keep cleaning products in a locked cabinet rather than simply 'up high'.",
      "Finally, walk your property's exterior at night. Motion-activated lighting near entry points is one of the most cost-effective deterrents available, and it pays for itself many times over in peace of mind alone.",
    ],
  },
  {
    slug: "off-plan-investment-still-makes-sense",
    title: "Why Off-Plan Investment Still Makes Sense in 2026",
    excerpt:
      "Buying before completion carries real risk — but for the right project and timeline, the numbers can still work strongly in an investor's favour.",
    category: "News",
    author: "David Chen",
    authorRole: "Head of Investments",
    date: "March 22, 2026",
    readTime: "7 min read",
    image: images.blogInvestment,
    content: [
      "Off-plan purchases — buying a unit before construction is complete — have a mixed reputation, largely because their outcomes depend so heavily on the developer's track record and the underlying market. But for investors who do their homework, off-plan can still offer meaningful advantages over buying a finished asset.",
      "The most obvious is price. Early-phase pricing in a multi-year development is typically set before the surrounding area has fully matured, which means investors who buy in phase one are pricing the asset against today's neighbourhood, not the one it will become by completion.",
      "The second is choice. Early buyers get first pick of floor plans, orientations, and views — details that materially affect both rental demand and resale value, and that are simply unavailable once a building is sold out.",
      "The risk side of the ledger is real: construction delays, changes to the final specification, and the possibility that market conditions shift before completion. The mitigant is developer selection. Look for a track record of delivering projects on time and to the promised specification — past performance is the best signal available for future delivery.",
      "Our view: off-plan remains a sound strategy for investors with a multi-year horizon and a developer they've vetted carefully. It's not a strategy for anyone who needs certainty about a move-in date, or who hasn't read the contract's clauses on delays and specification changes.",
    ],
  },
  {
    slug: "sustainable-building-materials-2026",
    title: "Sustainable Building Materials Shaping Construction in 2026",
    excerpt:
      "Cross-laminated timber, low-carbon concrete, and recycled steel are moving from pilot projects to standard specification.",
    category: "Property",
    author: "Aiko Tanaka",
    authorRole: "Construction Director",
    date: "March 4, 2026",
    readTime: "6 min read",
    image: images.blogSustainable,
    content: [
      "For years, 'sustainable materials' in construction meant a handful of pilot projects with premium budgets to match. That's changing quickly, as supply chains mature and the cost premium for lower-carbon alternatives continues to narrow.",
      "Cross-laminated timber (CLT) is perhaps the clearest example. Once a niche choice for boutique architecture, CLT is now specified on mid-rise residential and office projects for its speed of assembly as much as its sustainability credentials — panels arrive pre-cut and go up in a fraction of the time of equivalent concrete or steel structures.",
      "Low-carbon concrete mixes, which replace a portion of traditional cement with industrial by-products, are increasingly available from mainstream suppliers at a cost difference small enough that it's becoming a default specification rather than an upgrade.",
      "Recycled steel has been part of the supply chain for longer than most people realise, but verified-content recycled steel — with documentation suitable for green building certifications — is now widely available, removing one of the last barriers to specifying it as standard.",
      "The throughline across all of these materials is that they're winning on more than environmental credentials alone — speed, cost stability, and performance are increasingly part of the case. That's what tends to move a material from 'pilot' to 'standard'.",
    ],
  },
  {
    slug: "inside-our-renovation-playbook",
    title: "Inside Our Renovation Playbook: Adaptive Reuse",
    excerpt:
      "How we approach converting older industrial buildings into modern residential spaces — and what makes a building worth saving.",
    category: "Tips",
    author: "Marcus Reid",
    authorRole: "Property Management Lead",
    date: "February 18, 2026",
    readTime: "5 min read",
    image: images.blogRenovation,
    content: [
      "Not every old building is worth converting, and not every conversion preserves what made the original worth keeping in the first place. Over several adaptive reuse projects, we've developed a short list of questions we ask before committing to one.",
      "First: structure. A building's bones — its column grid, floor-to-floor heights, and load capacity — determine almost everything about what's possible inside. Generous floor-to-floor heights, in particular, are difficult and expensive to create from scratch, which is exactly why older industrial buildings are often such good candidates.",
      "Second: light. Sawtooth roofs, large factory windows, and skylights are assets that new construction rarely replicates at the same cost. Where possible, our approach is to preserve and restore these openings rather than reduce them for thermal performance — better glazing technology usually closes that gap without sacrificing the light.",
      "Third: character that can't be manufactured. Exposed brick, original steel trusses, timber ceilings with decades of patina — these are the details that make a converted space feel different from new construction, and they're the elements we go furthest to retain, even when it would be simpler to remove and replace.",
      "The result, when it works, is a building that offers something a from-scratch development can't: a sense of history alongside modern performance. That combination is increasingly what residents are looking for — and it's why adaptive reuse remains a meaningful part of our pipeline.",
    ],
  },
];

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}
