import { EXPORT_MARKETS } from "@/data/exportMarkets";
import {
  AWARD_YEARS,
  CSR_PARTNERS,
  LEADERSHIP_TEAM,
  PLANTS,
  SITE_CONFIG,
  VISION_PILLARS,
} from "@/data/siteContent";

export interface DentAiReply {
  text: string;
  followUps?: string[];
}

const COUNTRY_ALIASES: Record<string, string> = {
  "united states": "USA",
  "u.s.a": "USA",
  "u.s.": "USA",
  america: "USA",
  "united kingdom": "UK",
  britain: "UK",
  england: "UK",
  korea: "South Korea",
  "s. korea": "South Korea",
  "s korea": "South Korea",
  nz: "New Zealand",
  png: "Papua New Guinea",
};

function findMentionedMarket(query: string) {
  const lower = query.toLowerCase();

  for (const [alias, canonical] of Object.entries(COUNTRY_ALIASES)) {
    if (lower.includes(alias)) {
      return EXPORT_MARKETS.find((m) => m.name === canonical) ?? null;
    }
  }

  for (const market of EXPORT_MARKETS) {
    const nameLower = market.name.toLowerCase();
    const pattern = new RegExp(`\\b${nameLower.replace(".", "\\.")}\\b`, "i");
    if (pattern.test(lower)) {
      return market;
    }
  }

  return null;
}

export function getDentAiResponse(rawInput: string): DentAiReply {
  const q = rawInput.trim().toLowerCase();

  if (!q) {
    return {
      text: "Ask me anything about Global Dent Aids—including our 1.5M/day production, Zahoransky machinery, 3 Noida SEZ plants, 26 export markets, 99% eco-friendly birch brush, leadership, CSR, or contact details.",
      followUps: [
        "Daily capacity & machinery",
        "Export countries",
        "99% eco-friendly birch brush",
        "Certifications & awards",
      ],
    };
  }

  // 1. Concept / Official Website Notice
  if (
    /(official|real site|who built|who made|assessment|garage collective|concept|redesign|pritam)/i.test(
      q
    )
  ) {
    return {
      text: `${SITE_CONFIG.disclaimer} Every answer in DentAI is strictly locked to publicly visible facts from dentaids.com—no certifications, statistics, client names, or prices are invented.`,
      followUps: ["Company overview", "Contact details"],
    };
  }

  // 2. Specific Country Lookup across all 26 Verified Markets
  const matchedMarket = findMentionedMarket(q);
  if (matchedMarket) {
    if (matchedMarket.isHub) {
      return {
        text: `India is Global Dent Aids' manufacturing hub—operating 3 export-oriented plants inside the Noida Special Economic Zone (NSEZ Phase II, Uttar Pradesh 201305) producing ${SITE_CONFIG.dailyCapacity} interdental brushes every day.`,
        followUps: ["3 plant addresses", "All 26 export countries"],
      };
    }

    return {
      text: `Yes—${matchedMarket.name} (${matchedMarket.region}) is one of the 26 verified markets on Global Dent Aids' global footprint.\n• Status: ${matchedMarket.roleLabel}\n• Supply Origin: 3 Noida SEZ export plants in India (${SITE_CONFIG.dailyCapacity} brushes/day capacity)\n• For OEM samples or distribution terms in ${matchedMarket.name}, reach out via the Contact / RFQ page or ${SITE_CONFIG.email}.`,
      followUps: [
        "All 26 export countries",
        "99% eco-friendly birch brush",
        "Contact details",
      ],
    };
  }

  // 3. Pricing, MOQ & B2C Consumer Shop Separation
  if (
    /(buy|shop|retail|personal|consumer|stim|price|cost|moq|minimum order|lead time)/i.test(
      q
    )
  ) {
    if (/(buy|shop|retail|personal|consumer)/i.test(q)) {
      return {
        text: "Global Dent Aids' primary focus is B2B OEM and private-label contract manufacturing for global oral-care brands. Individual consumers and dental professionals looking for personal retail purchases are served separately through the Consumer Shop channel (linked from the Products & OEM page, rooted in founder Vir Dev Khuller's STIM Brushes brand). Retail prices are not invented here.",
        followUps: ["360° OEM solutions", "Company heritage (1965)"],
      };
    }

    return {
      text: `Custom OEM pricing, minimum order quantities (MOQs), and delivery lead times are not listed publicly on dentaids.com [to be confirmed directly by the OEM desk]. You can submit your target market, brush specifications, and estimated volume through the Contact / RFQ form or email ${SITE_CONFIG.email}.`,
      followUps: ["Daily capacity & machinery", "FSC™ eco-friendly options"],
    };
  }

  // 4. Vision & Core Values
  if (/(vision|mission|values|ethos|pillar|commitments)/i.test(q)) {
    const pillars = VISION_PILLARS.map((p, i) => `${i + 1}. ${p}`).join("\n");
    return {
      text: `Our Vision: "To be a global brand for interdental brushes and oral care products, while continuously achieving sustainability benchmarks."\n\nCore Commitments:\n${pillars}`,
      followUps: ["Leadership team", "Sustainability metrics"],
    };
  }

  // 5. Certifications, ISO, Quality & Awards
  if (/(certif|iso|fda|ce\b|fsc|award|quality|compliance|ministry)/i.test(q)) {
    return {
      text: `Verified credentials from dentaids.com:\n• FSC™ Certified: Products created from responsibly managed forests (FSC™-certified products available upon request).\n• Ministry of Commerce & Industry Award: Recognized as "Best Performing Factory in Oral Care" for 6 consecutive years (${AWARD_YEARS.join(", ")}).\n• Note: Additional ISO/FDA/CE standard codes are not listed in readable text on the current website [to be confirmed via the OEM desk].`,
      followUps: ["Sustainability metrics", "Daily capacity & machinery"],
    };
  }

  // 6. Export Footprint & 26 Countries
  if (
    /(export|country|countries|map|global|region|europe|asia|oceania|north america|sell|available|market)/i.test(
      q
    )
  ) {
    return {
      text: "Global Dent Aids serves 26 verified markets across 4 regions:\n• North America (2): Canada, USA\n• Europe (10): Iceland, UK, Norway, Sweden, Finland, Denmark, Germany, France, Spain, Italy\n• Asia (11): India (manufacturing hub), Bhutan, China, South Korea, Japan, Myanmar, Thailand, Cambodia, Vietnam, Philippines, Indonesia\n• Oceania (3): Papua New Guinea, Australia, New Zealand\n\nYou can also ask me about any specific country by name.",
      followUps: ["Do you export to Germany?", "Do you export to Japan?"],
    };
  }

  // 7. Manufacturing, Capacity, Zahoransky & 3 Plants
  if (
    /(manufactur|plant|factory|facilit|capacity|daily|1\.5|1,500|million|zahoransky|german|machine|nsez|noida)/i.test(
      q
    )
  ) {
    const plantList = PLANTS.map((p) => `• ${p.name}: ${p.address}`).join("\n");
    return {
      text: `Global Dent Aids manufactures ${SITE_CONFIG.dailyCapacity} interdental brushes every day using specialized automated equipment imported from Zahoransky in Germany across 3 Noida SEZ Phase II plants:\n${plantList}\n\nMachinery is also optimized for low power usage alongside 30% solar facility energy.`,
      followUps: ["Certifications & awards", "Sustainability metrics"],
    };
  }

  // 8. Products, OEM, Eco-Friendly Birch Brush & R&D
  if (
    /(product|oem|private label|interdental|brush|360|birch|bamboo|neem|starch|packaging|filament|eco|r&d|sample)/i.test(
      q
    )
  ) {
    return {
      text: "Global Dent Aids delivers 360-degree OEM & private-label solutions for interdental brushes and specialty dental-care products:\n• Interdental Brushes: Small, flexible brushes engineered to clean gaps between teeth, manufactured on German Zahoransky precision lines for major global oral-care brands.\n• 99% Eco-Friendly Brush: Industry pioneer with an FSC-sourced birch wood handle, renewable filament raw materials, and 100% recycled packaging.\n• Ongoing R&D: Developing interdental brushes using bamboo, neem, and starch raw materials to replace conventional plastics.",
      followUps: [
        "Certifications & awards",
        "Daily capacity & machinery",
        "Pricing & MOQ info",
      ],
    };
  }

  // 9. CSR & Community Organizations
  if (/(csr|communit|foundation|charity|ngo|bharat vikas|modicare|manav kalyan|arya samaj)/i.test(q)) {
    const orgs = CSR_PARTNERS.map((c) => `• ${c.name}: ${c.description}`).join(
      "\n"
    );
    return {
      text: `Global Dent Aids supports 4 community organizations:\n${orgs}`,
      followUps: ["Workplace safety & COVID-19 welfare", "Sustainability metrics"],
    };
  }

  // 10. Workplace Safety, Fire Drills, COVID-19 & Employee Appreciation
  if (/(safety|fire|marshal|drill|covid|pandemic|vaccin|employee|appreciation|welfare)/i.test(q)) {
    return {
      text: "People & Workplace Responsibility at Global Dent Aids:\n• Fire Safety: Appointed Fire Marshals receive emergency training, supported by periodic mock drills on fire safety equipment.\n• Employee Appreciation: Recognition programs designed to boost morale, productivity, team culture, and retention while lowering stress and absenteeism.\n• COVID-19 Response: 100% staff vaccination, zero layoffs or pay cuts, special COVID-19 health leave, remote work options, office sanitization, and spaced desks.",
      followUps: ["CSR organizations", "Careers & jobs"],
    };
  }

  // 11. Sustainability & Green Operations
  if (/(sustainab|green|solar|water|rainwater|carbon|led|plastic|responsib)/i.test(q)) {
    return {
      text: "Verified Sustainability Initiatives at Global Dent Aids:\n• Solar & Energy: 30% of facility energy comes from solar power, paired with natural-light facility design, energy-saving LEDs, and low-power machinery.\n• Water Conservation: Rainwater harvesting borewells across all plants increase wastewater management efficiency by 20%.\n• Eco Innovation: 99% eco-friendly birch wood interdental brush, renewable filaments, 100% recycled packaging, FSC™ certification (available on request), and active R&D in bamboo, neem, and starch materials.",
      followUps: ["CSR organizations", "Workplace safety & COVID-19 welfare"],
    };
  }

  // 12. Leadership Team & Board
  if (
    /(leader|director|ceo|cfo|vineet|renu|ramesh|sharan|viren|sanjeev|pradeep|kuljeet|navin|arun|amit|mike|management|board|team)/i.test(
      q
    )
  ) {
    const list = LEADERSHIP_TEAM.map((m) => `• ${m.name} — ${m.role}`).join(
      "\n"
    );
    return {
      text: `Global Dent Aids Senior Leadership & Board of Directors (12 members):\n${list}`,
      followUps: ["Company heritage (1965)", "Vision & commitments"],
    };
  }

  // 13. About, Heritage & Company Overview
  if (/(about|company|history|heritage|founder|vir dev|khuller|1965|overview|who are you|what do you do)/i.test(q)) {
    return {
      text: "Global Dent Aids Pvt. Ltd. is among the world's premium contract manufacturers of interdental brushes, based in Noida Special Economic Zone (NSEZ), India.\n• Heritage: Founded on the vision of Mr. Vir Dev Khuller, who launched STIM Brushes in 1965—one of India's oldest and most trusted oral-care brands.\n• Contract Manufacturing: Established by Managing Director Mr. Vineet Khuller to supply 360-degree OEM and private-label solutions (1.5M brushes/day) to some of the world's largest oral-care brands using Zahoransky (Germany) machines.",
      followUps: ["Leadership team", "3 plant addresses", "Export countries"],
    };
  }

  // 14. Careers & Jobs
  if (/(career|job|hiring|work|vacancy|openings|apply|resume|cv|intern)/i.test(q)) {
    return {
      text: `Global Dent Aids emphasizes quality, integrity, employee satisfaction, safety drills, and professional growth across its Noida SEZ Phase II campus. Specific open job listings are not itemized on dentaids.com [to be confirmed], so interested candidates can submit an application inquiry on the Careers page or email ${SITE_CONFIG.email}.`,
      followUps: ["Workplace safety & COVID-19 welfare", "3 plant addresses"],
    };
  }

  // 15. Contact, RFQ, Address, Phone & Email
  if (/(contact|rfq|quote|email|phone|call|address|reach|location|inquiry|talk)/i.test(q)) {
    return {
      text: `Direct Business & OEM Contact:\n• Main Branch: ${SITE_CONFIG.location}\n• Phone: ${SITE_CONFIG.phone}\n• Email: ${SITE_CONFIG.email}\n• Privacy: Global Dent Aids does not share inquiry details with outside parties.\nYou can also submit structured sample or OEM quote specifications through the Contact / RFQ page.`,
      followUps: ["3 plant addresses", "Pricing & MOQ info"],
    };
  }

  // 16. Greetings & Help
  if (/^(hi|hello|hey|good morning|good afternoon|good evening|help)\b/i.test(q)) {
    return {
      text: "Hello! I'm DentAI, your Global Dent Aids Pvt. Ltd. OEM specialist. Ask me anything about our 1.5M/day production, Zahoransky machinery, 3 Noida SEZ plants, 26 export markets, FSC™ eco-friendly brushes, leadership team, CSR, careers, or contact details.",
      followUps: [
        "Company overview",
        "Daily capacity & machinery",
        "Export countries",
        "Sustainability metrics",
      ],
    };
  }

  // 17. Fact-Locked Fallback
  return {
    text: "I stay strictly locked to verified Global Dent Aids data so I never guess or invent details. Try asking me about:\n• Daily capacity (1.5M brushes/day) & German Zahoransky lines\n• Our 3 Noida SEZ plants or any of our 26 export countries\n• 99% eco-friendly birch brush, FSC™ certification & 30% solar operations\n• Leadership team, 1965 STIM heritage, Ministry awards, CSR, careers, or contact info.",
    followUps: [
      "Company overview",
      "Export countries",
      "Certifications & awards",
      "Contact details",
    ],
  };
}
