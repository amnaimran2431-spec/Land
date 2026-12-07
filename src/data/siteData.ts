export interface HeroHighlight {
  id: string;
  /** Editable placeholder value — replace with verified company metrics when available */
  value: string;
  label: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  scope: string;
  image: string;
  alt: string;
}

export type PortfolioCategory =
  | 'All'
  | 'Residential'
  | 'Commercial'
  | 'Modern Villas'
  | 'Property Development';

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  conceptNote: string;
  architecturalStyle: string;
  image: string;
  alt: string;
  featured?: boolean;
}

export interface WhyChooseUsItem {
  id: string;
  index: string;
  title: string;
  description: string;
  iconName: 'shield' | 'award' | 'compass' | 'users' | 'layers';
}

export const COMPANY_INFO = {
  brand: 'LAND MARK GROUP',
  businessName: 'Land Mark Property & Developers',
  address: 'Office #19, Park Lane Society, Lahore, Pakistan',
  shortAddress: 'Park Lane Society, Lahore',
  phoneDisplay: '0320 4688668',
  phoneHref: 'tel:+923204688668',
  whatsappDisplay: '+92 320 4688668',
  whatsappHref: 'https://wa.me/923204688668',
} as const;

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Contact', href: '#contact' },
] as const;

/**
 * Editable Hero Highlight Placeholders
 * Replace these baseline placeholders with verified company milestones
 * (e.g., completed villas, years active, or square footage delivered) as needed.
 */
export const HERO_HIGHLIGHTS: HeroHighlight[] = [
  {
    id: 'delivery',
    value: 'Turnkey',
    label: 'Design & Build Solutions',
  },
  {
    id: 'standard',
    value: 'Bespoke',
    label: 'Modern Villa Architecture',
  },
  {
    id: 'location',
    value: 'Lahore',
    label: 'Park Lane Society Office',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'residential-construction',
    number: '01',
    title: 'Residential Construction',
    summary:
      'Custom home building engineered with structural precision, weather-resilient materials, and refined interior finishes.',
    scope: 'Grey Structure · Turnkey Execution',
    image: '/src/assets/images/service_residential_villa_1796647097856.jpg',
    alt: 'Modern luxury residential house exterior with stone facade and warm cedar accents',
  },
  {
    id: 'commercial-construction',
    number: '02',
    title: 'Commercial Construction',
    summary:
      'Contemporary office buildings, retail plazas, and mixed-use commercial spaces built for functionality and long-term value.',
    scope: 'Corporate Plazas · Retail Spaces',
    image: '/src/assets/images/service_commercial_tower_1796647098733.jpg',
    alt: 'Contemporary glass and stone commercial building facade at dusk',
  },
  {
    id: 'property-development',
    number: '03',
    title: 'Property Development',
    summary:
      'End-to-end land development from feasibility evaluation and site planning to infrastructure readiness and project delivery.',
    scope: 'Site Planning · Estate Development',
    image: '/src/assets/images/service_property_development_1796647098287.jpg',
    alt: 'Master-planned upscale residential community with landscaped boulevards',
  },
  {
    id: 'real-estate-consultation',
    number: '04',
    title: 'Real Estate Consultation',
    summary:
      'Practical advisory on plot selection, development viability, budget structuring, and residential or commercial property strategy in Lahore.',
    scope: 'Plot Advisory · Feasibility Guidance',
    image: '/src/assets/images/about_luxury_residence_1796647097115.jpg',
    alt: 'Contemporary limestone and glass residence with landscaped entrance courtyard',
  },
  {
    id: 'architectural-planning',
    number: '05',
    title: 'Architectural Planning',
    summary:
      'Thoughtful spatial layouts, elevation concepts, natural daylight optimization, and detailed working drawings tailored to each plot.',
    scope: '3D Elevations · Working Drawings',
    image: '/src/assets/images/service_architectural_planning_1796647097519.jpg',
    alt: 'Architectural studio desk with scale villa model, blueprints, and travertine material samples',
  },
  {
    id: 'modern-villa-development',
    number: '06',
    title: 'Modern Villa Development',
    summary:
      'Signature two-storey luxury villas featuring expansive glazing, cantilevered silhouettes, timber soffits, and integrated outdoor living.',
    scope: 'Bespoke Villas · Outdoor Living',
    image: '/src/assets/images/hero_luxury_villa_1796647096806.jpg',
    alt: 'Evening architectural view of a modern two-storey luxury villa with swimming pool and warm interior lighting',
  },
];

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Residential',
  'Commercial',
  'Modern Villas',
  'Property Development',
];

/**
 * Sample Architectural Showcase Concepts
 * Note: Images below are sample architectural visual placeholders illustrating
 * Land Mark Group's design direction and capabilities.
 */
export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'concept-courtyard-villa',
    title: 'Twilight Cantilevered Pool Villa',
    category: 'Modern Villas',
    conceptNote: 'Architectural Concept · Visual Reference',
    architecturalStyle:
      'Board-formed concrete volumes paired with warm teak soffits, floor-to-ceiling thermal glazing, and a reflective courtyard pool.',
    image: '/src/assets/images/hero_luxury_villa_1796647096806.jpg',
    alt: 'Sample modern two-storey luxury villa concept with swimming pool and warm evening lighting',
    featured: true,
  },
  {
    id: 'concept-travertine-residence',
    title: 'Travertine & Bronze Residence',
    category: 'Residential',
    conceptNote: 'Architectural Concept · Visual Reference',
    architecturalStyle:
      'Natural travertine facade, recessed bronze framing, cantilevered upper terrace, and landscaped stone courtyard approach.',
    image: '/src/assets/images/about_luxury_residence_1796647097115.jpg',
    alt: 'Sample residential architectural concept with travertine stone facade and glass terrace',
  },
  {
    id: 'concept-cedar-estate',
    title: 'Double-Height Glass Family Home',
    category: 'Residential',
    conceptNote: 'Architectural Concept · Visual Reference',
    architecturalStyle:
      'Symmetrical stone and cedar exterior framing a double-height sunlit foyer with sculpted stair geometry.',
    image: '/src/assets/images/service_residential_villa_1796647097856.jpg',
    alt: 'Sample residential family home concept with double-height glass entrance and stone masonry',
  },
  {
    id: 'concept-commercial-plaza',
    title: 'Glass & Limestone Corporate Plaza',
    category: 'Commercial',
    conceptNote: 'Architectural Concept · Visual Reference',
    architecturalStyle:
      'High-efficiency curtain wall facade anchored by solid limestone colonnades and an illuminated pedestrian forecourt.',
    image: '/src/assets/images/service_commercial_tower_1796647098733.jpg',
    alt: 'Sample commercial plaza concept featuring curtain-wall glass and landscaped forecourt',
  },
  {
    id: 'concept-master-community',
    title: 'Parkside Boulevard Enclave',
    category: 'Property Development',
    conceptNote: 'Architectural Concept · Visual Reference',
    architecturalStyle:
      'Master-planned residential layout integrating tree-lined avenues, central green corridors, and cohesive architectural guidelines.',
    image: '/src/assets/images/service_property_development_1796647098287.jpg',
    alt: 'Sample property development concept showing tree-lined boulevards and central park',
  },
  {
    id: 'concept-bespoke-blueprint',
    title: 'Bespoke Villa Spatial Study',
    category: 'Modern Villas',
    conceptNote: 'Architectural Concept · Visual Reference',
    architecturalStyle:
      'Precision scale modeling and material curation balancing indoor-outdoor flow, travertine surfaces, and walnut detailing.',
    image: '/src/assets/images/service_architectural_planning_1796647097519.jpg',
    alt: 'Architectural planning concept featuring scale villa model and natural stone swatches',
  },
];

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    id: 'professional-approach',
    index: '01',
    title: 'Professional Approach',
    description:
      'Clear communication, structured project milestones, and disciplined site supervision from initial consultation through handover.',
    iconName: 'shield',
  },
  {
    id: 'quality-focused-solutions',
    index: '02',
    title: 'Quality-Focused Solutions',
    description:
      'Verified structural materials, tested construction standards, and durable finishes selected for long-term performance.',
    iconName: 'award',
  },
  {
    id: 'modern-design-vision',
    index: '03',
    title: 'Modern Design Vision',
    description:
      'Contemporary architectural proportions, natural light integration, and clean material palettes tailored to modern living.',
    iconName: 'compass',
  },
  {
    id: 'client-satisfaction',
    index: '04',
    title: 'Client Satisfaction',
    description:
      'Every project is guided around the client’s goals, transparent budgeting, and responsive decision-making at each stage.',
    iconName: 'users',
  },
  {
    id: 'attention-to-detail',
    index: '05',
    title: 'Attention to Detail',
    description:
      'Careful coordination across elevation lines, joinery, lighting, and exterior landscaping so every corner feels cohesive.',
    iconName: 'layers',
  },
];
