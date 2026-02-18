import { Wifi, Monitor, Printer, Gamepad2, Coffee, Scan } from 'lucide-react';

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: typeof Wifi;
}

export interface PriceItem {
  id: string;
  title: string;
  price: string;
  unit: string;
  features?: string[];
}

export const services: Service[] = [
  {
    id: 'internet',
    title: 'High-Speed Internet',
    description: 'Lightning-fast fiber optic connection for browsing, streaming, and downloads.',
    icon: Wifi,
  },
  {
    id: 'computers',
    title: 'PC Workstations',
    description: 'Modern computers with latest software for work, study, or personal use.',
    icon: Monitor,
  },
  {
    id: 'gaming',
    title: 'Gaming Stations',
    description: 'High-performance gaming PCs with popular titles and comfortable seating.',
    icon: Gamepad2,
  },
  {
    id: 'printing',
    title: 'Printing Services',
    description: 'Color and black & white printing, copying, and document services.',
    icon: Printer,
  },
  {
    id: 'scanning',
    title: 'Scanning & Copying',
    description: 'Professional scanning and copying services for all your document needs.',
    icon: Scan,
  },
  {
    id: 'refreshments',
    title: 'Refreshments',
    description: 'Coffee, snacks, and beverages to keep you energized while you work or play.',
    icon: Coffee,
  },
];

export const pricing: PriceItem[] = [
  {
    id: 'internet-basic',
    title: 'Internet Access',
    price: '$3',
    unit: 'per hour',
    features: ['High-speed WiFi', 'Unlimited bandwidth', 'Secure connection'],
  },
  {
    id: 'pc-standard',
    title: 'PC Workstation',
    price: '$5',
    unit: 'per hour',
    features: ['Latest software', 'Office suite', 'Fast processors'],
  },
  {
    id: 'gaming',
    title: 'Gaming Station',
    price: '$8',
    unit: 'per hour',
    features: ['High-end GPU', 'Popular games', 'Gaming peripherals'],
  },
  {
    id: 'printing-bw',
    title: 'B&W Printing',
    price: '$0.15',
    unit: 'per page',
    features: ['Letter & A4 size', 'Fast printing', 'Quality output'],
  },
  {
    id: 'printing-color',
    title: 'Color Printing',
    price: '$0.50',
    unit: 'per page',
    features: ['Vibrant colors', 'Photo quality', 'Multiple sizes'],
  },
  {
    id: 'scanning',
    title: 'Scanning',
    price: '$1',
    unit: 'per page',
    features: ['High resolution', 'PDF format', 'Email delivery'],
  },
];
