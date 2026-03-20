import { Property, Zone, MarketReport, Guide, Developer } from './types';

export const ZONES: Zone[] = [
  {
    id: 'klcc',
    name: 'KLCC & City Centre',
    description: 'The heartbeat of Malaysia\'s economy, featuring iconic skyscrapers and high-end urban living.',
    image: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&q=80&w=1000',
    highlights: ['High-rise luxury condos', 'Office tower investments', 'Hotel suites', 'Integrated entertainment'],
  },
  {
    id: 'mont-kiara',
    name: 'Mont Kiara & Damansara',
    description: 'Premier residential enclaves favored by expatriates and high-net-worth individuals.',
    image: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&q=80&w=1000',
    highlights: ['Expat-friendly luxury', 'Landed properties', 'High rental yield', 'International schools'],
  },
  {
    id: 'penang',
    name: 'Penang',
    description: 'A unique blend of UNESCO heritage charm and modern beachfront luxury.',
    image: 'https://images.unsplash.com/photo-1595438662299-5976db63a59e?auto=format&fit=crop&q=80&w=1000',
    highlights: ['Heritage properties', 'Beachfront villas', 'Commercial hubs', 'Medical tourism'],
  },
  {
    id: 'johor',
    name: 'Johor (Iskandar Malaysia)',
    description: 'Strategic southern gateway with massive cross-border economic potential.',
    image: 'https://images.unsplash.com/photo-1590603740183-980e7f6920eb?auto=format&fit=crop&q=80&w=1000',
    highlights: ['Medini developments', 'Forest City', 'Industrial investments', 'Singapore proximity'],
  },
  {
    id: 'genting',
    name: 'Genting Highlands',
    description: 'Premier entertainment and resort destination with high-altitude luxury living.',
    image: 'https://images.unsplash.com/photo-1518105779142-d975f22f1b0a?auto=format&fit=crop&q=80&w=1000',
    highlights: ['Resort villas', 'Platinum Casino adjacent', 'Integrated resort property', 'High rental demand'],
  },
];

export const PROPERTIES: Property[] = [
  {
    id: '1',
    title: 'The Platinum Sky Residence',
    zone: 'klcc',
    type: 'Luxury Condominium',
    price: 'RM 4,500,000',
    roi: '5.2%',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=800',
    features: ['KLCC View', 'Private Lift', 'Concierge Service'],
  },
  {
    id: '2',
    title: 'Highland Resort Villas',
    zone: 'genting',
    type: 'Integrated Resort Property',
    price: 'RM 3,200,000',
    roi: '7.5%',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800',
    features: ['Casino Adjacent', 'Fully Furnished', 'Rental Guarantee'],
  },
  {
    id: '3',
    title: 'Damansara Heights Estate',
    zone: 'mont-kiara',
    type: 'Landed Villa',
    price: 'RM 12,000,000',
    roi: '3.8%',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=800',
    features: ['Private Pool', 'Gated & Guarded', 'Smart Home'],
  },
  {
    id: '4',
    title: 'Gurney Drive Penthouse',
    zone: 'penang',
    type: 'Luxury Condominium',
    price: 'RM 5,800,000',
    roi: '4.5%',
    image: 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&q=80&w=800',
    features: ['Sea View', 'Direct Beach Access', 'Spacious Balcony'],
  },
  {
    id: '5',
    title: 'Platinum Heights Genting',
    zone: 'genting',
    type: 'Hotel & Serviced Suite',
    price: 'RM 1,800,000',
    roi: '8.2%',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800',
    features: ['Next to Platinum Casino', 'Managed by Platinum Resorts', 'High Occupancy'],
  },
];

export const MARKET_REPORTS: MarketReport[] = [
  {
    id: 'q1-2024',
    title: 'Q1 2024 Luxury Residential Report',
    date: 'March 2024',
    summary: 'Steady growth in KLCC and Mont Kiara as international borders fully stabilize.',
    downloadUrl: '#',
  },
  {
    id: 'resort-2024',
    title: 'Integrated Resort Investment Outlook',
    date: 'February 2024',
    summary: 'Analysis of rental yields in Genting Highlands and Johor entertainment zones.',
    downloadUrl: '#',
  },
];

export const GUIDES: Guide[] = [
  {
    id: 'foreign-ownership',
    title: 'Foreign Property Ownership in Malaysia',
    category: 'Legal',
    description: 'A comprehensive guide to thresholds, MM2H, and legal procedures for international investors.',
  },
  {
    id: 'resort-investing',
    title: 'Investing in Resort Zone Properties',
    category: 'Investment',
    description: 'Understanding rental guarantees and occupancy trends in entertainment districts.',
  },
];

export const DEVELOPERS: Developer[] = [
  {
    id: 'platinum-resorts',
    name: 'Platinum Resort Developments',
    description: 'Leading developer of integrated resort properties and luxury entertainment districts.',
    logo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&q=80&w=200',
    featured: true,
  },
  {
    id: 'kl-land',
    name: 'KL Prestige Land',
    description: 'Specializing in ultra-luxury high-rise developments in the heart of Kuala Lumpur.',
    logo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&q=80&w=200',
    featured: false,
  },
];
