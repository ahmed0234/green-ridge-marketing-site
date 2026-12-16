export const COMPANY_INFO = {
  name: "Greenridge Roofing & Exteriors",
  shortName: "Greenridge Roofing",
  tagline: "Built to Weather Every Pacific Northwest Storm",
  phoneDisplay: "(503) 555-0194",
  phoneHref: "tel:+15035550194",
  email: "estimates@greenridgeroofing.com",
  address: "4820 NW Harvest Ridge Rd, Suite 210, Portland, OR 97229",
  serviceArea: "Portland Metro, Lake Oswego, Beaverton, Tigard, West Linn & Vancouver",
  hours: "Mon–Sat: 7:00 AM – 7:00 PM · 24/7 Storm Response",
  license: "OR CCB #248910 · WA GREENRE794KL",
} as const;

export interface ServiceItem {
  id: string;
  title: string;
  summary: string;
  turnaround: string;
  warranty: string;
  highlights: string[];
  details: string;
  badge: string;
  iconName: "home" | "layers" | "wrench" | "cloud" | "building" | "droplets";
}

export const SERVICES: ServiceItem[] = [
  {
    id: "roof-replacement",
    title: "Complete Roof Replacement",
    summary:
      "Full tear-off and installation using Class 4 impact-rated architectural shingles, synthetic underlayment, and balanced ridge ventilation.",
    turnaround: "1–3 Day Completion",
    warranty: "25-Yr Workmanship + 50-Yr Material",
    badge: "Most Popular",
    iconName: "home",
    highlights: [
      "Decking rot inspection & replacement",
      "Ice & water shield in all valleys",
      "Magnetic nail sweep & dump haul-away",
    ],
    details:
      "Every full roof replacement begins with stripping existing layers down to bare plywood decking so hidden moisture damage is never covered up. We install breathable synthetic felt, heavy-gauge drip edge, and GAF Timberline HDZ® or Owens Corning Duration® shingles rated for 130 MPH winds.",
  },
  {
    id: "metal-roofing",
    title: "Standing Seam Metal Roofing",
    summary:
      "Architectural 24-gauge concealed-fastener steel and aluminum roof systems engineered for 50+ years of moss-free, fire-resistant protection.",
    turnaround: "3–5 Day Fabrication & Install",
    warranty: "40-Yr PVDF Finish Warranty",
    badge: "50-Year Lifespan",
    iconName: "layers",
    highlights: [
      "Hidden clips allow thermal expansion",
      "Kynar 500® fade-resistant finishes",
      "Solar-panel clamp compatibility",
    ],
    details:
      "Custom roll-formed on-site to eliminate horizontal seams and exposed screw washers. Our standing-seam panels shed heavy pine needles and winter rain effortlessly while reflecting summer radiant heat to lower attic cooling loads by up to 22%.",
  },
  {
    id: "roof-repair",
    title: "Precision Leak & Roof Repair",
    summary:
      "Targeted infrared moisture diagnostics, chimney flashing rebuilds, pipe boot upgrades, and wind-lifted shingle replacements.",
    turnaround: "Same-Week Service",
    warranty: "5-Year Leak-Free Repair Guarantee",
    badge: "Rapid Dispatch",
    iconName: "wrench",
    highlights: [
      "Thermal camera leak tracing",
      "Lead & copper flashing upgrades",
      "Photo documentation before & after",
    ],
    details:
      "Stop small ceiling stains before they compromise attic framing and insulation. Our dedicated repair technicians carry color-matched shingles, silicone pipe collars, and custom step flashing on every truck to solve most active leaks in a single visit.",
  },
  {
    id: "storm-restoration",
    title: "Storm & Wind Damage Restoration",
    summary:
      "24/7 emergency tarping, fallen branch mitigation, drone damage mapping, and transparent documentation for homeowner insurance claims.",
    turnaround: "Under 3-Hr Emergency Tarping",
    warranty: "Full Code-Upgrade Compliance",
    badge: "24/7 Emergency",
    iconName: "cloud",
    highlights: [
      "FAA-certified drone inspection reports",
      "Direct adjuster walkthrough support",
      "Temporary weatherproofing included",
    ],
    details:
      "When windstorms or hail strike the Willamette Valley, immediate containment saves drywall and hardwood floors. We stabilize exposed roof sections within hours and compile high-resolution imagery and Xactimate-compatible line items for smooth claim processing.",
  },
  {
    id: "commercial-roofing",
    title: "Commercial Flat & TPO Systems",
    summary:
      "Heat-welded white TPO membranes, EPDM rubber systems, and reflective silicone coatings for warehouses, retail, and multifamily properties.",
    turnaround: "Phased Zero-Downtime Scheduling",
    warranty: "20-Yr NDL Manufacturer Warranty",
    badge: "Commercial Grade",
    iconName: "building",
    highlights: [
      "Energy-Star reflective membranes",
      "Tapered insulation for ponding drainage",
      "Scheduled preventive maintenance plans",
    ],
    details:
      "Designed for low-slope commercial roofs needing long-term watertight integrity without disrupting daily tenant or warehouse operations. Includes core-sample moisture analysis, custom perimeter metal coping, and annual drainage audits.",
  },
  {
    id: "gutters-skylights",
    title: "Seamless Gutters & Skylights",
    summary:
      "Heavy-duty 6-inch continuous aluminum gutters, micromesh leaf guards, and leak-proof VELUX solar-venting skylights.",
    turnaround: "1-Day Add-On or Standalone",
    warranty: "20-Yr No-Clog & Seal Warranty",
    badge: "Exterior Care",
    iconName: "droplets",
    highlights: [
      "Custom extruded to exact fascia length",
      "Hidden structural screw hangers",
      "Triple-seal VELUX skylight flashing",
    ],
    details:
      "Protect foundations and siding from Pacific Northwest downpours with oversized 6-inch gutters and 3x4 downspouts. Pair your roof upgrade with fresh VELUX skylights that bring daylight indoors with a zero-leak factory flashing kit.",
  },
];

export interface TrustMetric {
  value: string;
  label: string;
  detail: string;
}

export const TRUST_METRICS: TrustMetric[] = [
  {
    value: "4.9 / 5.0",
    label: "Verified Rating",
    detail: "642+ Google & BBB homeowner reviews",
  },
  {
    value: "22+ Years",
    label: "Local Craftsmanship",
    detail: "Serving Greater Portland since 2004",
  },
  {
    value: "3,840+",
    label: "Roofs Completed",
    detail: "100% in-house W-2 certified installers",
  },
  {
    value: "25-Year",
    label: "Workmanship Warranty",
    detail: "Written transferable coverage included",
  },
];

export const CERTIFICATIONS = [
  {
    name: "GAF Master Elite®",
    subtitle: "Top 2% of Roofing Contractors Nationwide",
  },
  {
    name: "Owens Corning Preferred",
    subtitle: "Certified System Warranty Installer",
  },
  {
    name: "BBB A+ Accredited",
    subtitle: "Zero Unresolved Complaints Since 2004",
  },
  {
    name: "$2M Liability & Workers' Comp",
    subtitle: "OR CCB #248910 · Full Bonded Protection",
  },
];

export interface ProjectCaseStudy {
  id: string;
  title: string;
  category: "Residential" | "Metal" | "Commercial";
  location: string;
  image: string;
  imageAlt: string;
  duration: string;
  area: string;
  system: string;
  beforeIssue: string;
  afterResult: string;
  metrics: { label: string; value: string }[];
  summary: string;
}

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: "laurelhurst-craftsman",
    title: "Laurelhurst Craftsman Full Architectural Re-Roof",
    category: "Residential",
    location: "NE Portland, OR",
    image: "/images/project-craftsman-roof.jpg",
    imageAlt: "Pacific Northwest Craftsman home with new dark charcoal architectural shingle roof",
    duration: "2 Days",
    area: "3,450 sq ft",
    system: "GAF Timberline HDZ® Charcoal",
    beforeIssue: "24-year-old curling 3-tab shingles, rusted valley flashing, and poor attic intake airflow.",
    afterResult: "Zero attic moisture, continuous Cobra® ridge ventilation, and a 130 MPH wind-rated warranty.",
    metrics: [
      { label: "Completion Time", value: "2 Days" },
      { label: "Attic Temp Drop", value: "-14°F" },
      { label: "Wind Rating", value: "130 MPH" },
    ],
    summary:
      "We stripped two layers of aging composition roofing, replaced 4 sheets of water-stained CDX plywood along the rear dormer, installed ice-and-water barrier across every valley, and finished with high-definition charcoal architectural shingles.",
  },
  {
    id: "lake-oswego-metal",
    title: "Lake Oswego Matte Forest Standing Seam System",
    category: "Metal",
    location: "Lake Oswego, OR",
    image: "/images/project-metal-roof.jpg",
    imageAlt: "Modern cedar and stone residence with matte forest-green standing seam metal roof",
    duration: "4 Days",
    area: "4,100 sq ft",
    system: "24-Gauge Matte Forest Green Steel",
    beforeIssue: "Heavy moss buildup on aging cedar shake roof causing recurring chimney counter-flashing leaks.",
    afterResult: "Zero-maintenance 50-year standing-seam roof with custom chimney cricket and snow retention.",
    metrics: [
      { label: "Expected Lifespan", value: "50+ Yrs" },
      { label: "Fire Class", value: "Class A" },
      { label: "Solar Cooling Gain", value: "22% Less" },
    ],
    summary:
      "Fabricated on-site in continuous eave-to-ridge panels, this 24-gauge Kynar-coated standing seam installation blends seamlessly with the surrounding fir canopy while offering Class A fire protection and lifetime moss resistance.",
  },
  {
    id: "beaverton-tpo-commercial",
    title: "Beaverton Medical & Office Complex TPO Overlay",
    category: "Commercial",
    location: "Beaverton, OR",
    image: "/images/project-commercial-tpo.jpg",
    imageAlt: "Clean bright white commercial TPO flat roof on a modern low-rise office building",
    duration: "6 Days",
    area: "18,400 sq ft",
    system: "60-Mil Carlisle White TPO + Tapered ISO",
    beforeIssue: "Ponding water over HVAC curbs and split seams in an aging 19-year-old built-up gravel roof.",
    afterResult: "Positive slope drainage to scuppers, heat-welded seams, and 28% lower summer HVAC runtime.",
    metrics: [
      { label: "Roof Footprint", value: "18,400 sq ft" },
      { label: "Cooling Savings", value: "28%" },
      { label: "NDL Warranty", value: "20 Years" },
    ],
    summary:
      "Completed in phased sections with zero tenant disruption. We installed tapered polyiso insulation boards to eliminate standing water around rooftop mechanical units and heat-welded an Energy Star white TPO membrane.",
  },
];

export interface TestimonialItem {
  id: string;
  name: string;
  neighborhood: string;
  projectType: string;
  rating: number;
  quote: string;
  fullStory: string;
  verifiedDate: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "review-1",
    name: "Marcus & Elena Vance",
    neighborhood: "Laurelhurst, Portland",
    projectType: "Full Architectural Shingle Replacement",
    rating: 5,
    quote:
      "Greenridge gave us a line-by-line quote with drone photos of our decking before we spent a dime. Their crew stripped and replaced our entire 3,400 sq ft roof in two days flat.",
    fullStory:
      "Three other roofers gave vague one-page numbers. Greenridge walked our attic, showed us where old bathroom vents were venting into the rafters, fixed the venting properly, and ran magnets across our driveway three times before leaving. Not a single stray nail found.",
    verifiedDate: "October 2026",
  },
  {
    id: "review-2",
    name: "Dr. Hannah Lindqvist",
    neighborhood: "Lake Oswego, OR",
    projectType: "Matte Forest Standing Seam Metal Roof",
    rating: 5,
    quote:
      "The matte green standing seam transformed our cedar home. Even during November atmospheric rivers, it's whisper-quiet inside and sheds pine needles automatically.",
    fullStory:
      "We wanted a 50-year roof that complemented our surrounding trees rather than looking industrial. Project lead Devon walked us through 14 metal samples, fabricated custom chimney crickets on-site, and wrapped up right on schedule.",
    verifiedDate: "September 2026",
  },
  {
    id: "review-3",
    name: "Carlos Mendez",
    neighborhood: "Beaverton Commercial Park",
    projectType: "18,400 sq ft Commercial TPO Membrane",
    rating: 5,
    quote:
      "Zero disruption to our medical tenants during installation, and our upper-floor AC units immediately ran noticeably less once the white reflective TPO went on.",
    fullStory:
      "Managing a multi-tenant medical office means noise and parking control are critical. Greenridge staged deliveries at 6:30 AM, coordinated crane lifts seamlessly, and delivered the 20-year manufacturer NDL warranty certificate the same week.",
    verifiedDate: "August 2026",
  },
];

export const INSPECTION_CHECKLIST = [
  "Shingle granule loss, wind creasing & nail pops",
  "Valley flashing, chimney step & counter-flashing",
  "Plumbing vent boots & neoprene collar cracking",
  "Skylight perimeter seals & curb moisture",
  "OSB/Plywood attic decking soft-spot scan",
  "Ridge vent & soffit intake airflow balance",
  "Bath/kitchen exhaust ducting termination check",
  "Fascia board, drip edge & gutter pitch alignment",
];
