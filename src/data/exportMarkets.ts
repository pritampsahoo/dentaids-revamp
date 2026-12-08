export type MarketRegion = "All" | "North America" | "Europe" | "Asia" | "Oceania";

export interface ExportMarket {
  isoNumeric: string; // 3-digit ISO 3166-1 numeric code used by world-atlas
  name: string;
  region: Exclude<MarketRegion, "All">;
  coords: [number, number]; // [longitude, latitude]
  isHub?: boolean;
  roleLabel: string;
}

export const NOIDA_HUB_COORDS: [number, number] = [77.391, 28.5355];

export const REGION_VIEWS: Record<
  MarketRegion,
  { label: string; center: [number, number] }
> = {
  All: { label: "All 26 Markets", center: [68, 24] },
  Europe: { label: "Europe (10)", center: [12, 54] },
  Asia: { label: "Asia (11)", center: [104, 22] },
  Oceania: { label: "Oceania (3)", center: [142, -25] },
  "North America": { label: "North America (2)", center: [-100, 46] },
};

export const EXPORT_MARKETS: ExportMarket[] = [
  // North America (2)
  {
    isoNumeric: "124",
    name: "Canada",
    region: "North America",
    coords: [-106.3468, 56.1304],
    roleLabel: "Verified Export Market",
  },
  {
    isoNumeric: "840",
    name: "USA",
    region: "North America",
    coords: [-98.5795, 39.8283],
    roleLabel: "Verified Export Market",
  },

  // Europe (10)
  {
    isoNumeric: "352",
    name: "Iceland",
    region: "Europe",
    coords: [-19.0208, 64.9631],
    roleLabel: "Verified Export Market",
  },
  {
    isoNumeric: "826",
    name: "UK",
    region: "Europe",
    coords: [-2.5479, 54.0934],
    roleLabel: "Verified Export Market",
  },
  {
    isoNumeric: "578",
    name: "Norway",
    region: "Europe",
    coords: [8.4689, 60.472],
    roleLabel: "Verified Export Market",
  },
  {
    isoNumeric: "752",
    name: "Sweden",
    region: "Europe",
    coords: [18.6435, 60.1282],
    roleLabel: "Verified Export Market",
  },
  {
    isoNumeric: "246",
    name: "Finland",
    region: "Europe",
    coords: [25.7482, 61.9241],
    roleLabel: "Verified Export Market",
  },
  {
    isoNumeric: "208",
    name: "Denmark",
    region: "Europe",
    coords: [9.5018, 56.2639],
    roleLabel: "Verified Export Market",
  },
  {
    isoNumeric: "276",
    name: "Germany",
    region: "Europe",
    coords: [10.4515, 51.1657],
    roleLabel: "Verified Export Market & Zahoransky Tech Origin",
  },
  {
    isoNumeric: "250",
    name: "France",
    region: "Europe",
    coords: [2.2137, 46.2276],
    roleLabel: "Verified Export Market",
  },
  {
    isoNumeric: "724",
    name: "Spain",
    region: "Europe",
    coords: [-3.7492, 40.4637],
    roleLabel: "Verified Export Market",
  },
  {
    isoNumeric: "380",
    name: "Italy",
    region: "Europe",
    coords: [12.5674, 41.8719],
    roleLabel: "Verified Export Market",
  },

  // Asia (11)
  {
    isoNumeric: "356",
    name: "India",
    region: "Asia",
    coords: NOIDA_HUB_COORDS,
    isHub: true,
    roleLabel: "Manufacturing Hub (3 Noida SEZ Plants)",
  },
  {
    isoNumeric: "064",
    name: "Bhutan",
    region: "Asia",
    coords: [90.4336, 27.5142],
    roleLabel: "Verified Export Market",
  },
  {
    isoNumeric: "156",
    name: "China",
    region: "Asia",
    coords: [104.1954, 35.8617],
    roleLabel: "Verified Export Market",
  },
  {
    isoNumeric: "410",
    name: "South Korea",
    region: "Asia",
    coords: [127.7669, 35.9078],
    roleLabel: "Verified Export Market",
  },
  {
    isoNumeric: "392",
    name: "Japan",
    region: "Asia",
    coords: [138.2529, 36.2048],
    roleLabel: "Verified Export Market",
  },
  {
    isoNumeric: "104",
    name: "Myanmar",
    region: "Asia",
    coords: [95.956, 21.9162],
    roleLabel: "Verified Export Market",
  },
  {
    isoNumeric: "764",
    name: "Thailand",
    region: "Asia",
    coords: [100.9925, 15.87],
    roleLabel: "Verified Export Market",
  },
  {
    isoNumeric: "116",
    name: "Cambodia",
    region: "Asia",
    coords: [104.991, 12.5657],
    roleLabel: "Verified Export Market",
  },
  {
    isoNumeric: "704",
    name: "Vietnam",
    region: "Asia",
    coords: [108.2772, 14.0583],
    roleLabel: "Verified Export Market",
  },
  {
    isoNumeric: "608",
    name: "Philippines",
    region: "Asia",
    coords: [121.774, 12.8797],
    roleLabel: "Verified Export Market",
  },
  {
    isoNumeric: "360",
    name: "Indonesia",
    region: "Asia",
    coords: [113.9213, -0.7893],
    roleLabel: "Verified Export Market",
  },

  // Oceania (3)
  {
    isoNumeric: "598",
    name: "Papua New Guinea",
    region: "Oceania",
    coords: [143.9555, -6.315],
    roleLabel: "Verified Export Market",
  },
  {
    isoNumeric: "036",
    name: "Australia",
    region: "Oceania",
    coords: [133.7751, -25.2744],
    roleLabel: "Verified Export Market",
  },
  {
    isoNumeric: "554",
    name: "New Zealand",
    region: "Oceania",
    coords: [174.886, -40.9006],
    roleLabel: "Verified Export Market",
  },
];

export const MARKET_BY_ISO: Record<string, ExportMarket> = Object.fromEntries(
  EXPORT_MARKETS.map((m) => [m.isoNumeric, m])
);
