import {
  Sun,
  Plug,
  Sprout,
  Cpu,
  CircuitBoard,
  Calculator,
  Factory,
  Leaf,
  Droplets,
  BatteryCharging,
  Radio,
  Activity,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export type ProductCategory = 'Solar' | 'Wired' | 'Wireless';

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
  category: ProductCategory;
  tagline: string;
  description: string;
  image: string;
  icon: LucideIcon;
  features: string[];
  specs: ProductSpec[];
  gradient: string;
  badge?: string;
}

export type CourseMode = 'Offline' | 'Online' | 'Hybrid';

export interface Course {
  id: string;
  title: string;
  mode: CourseMode;
  availableModes: CourseMode[];
  modeDetail: string;
  duration: string;
  fee: number;
  seats: number;
  description: string;
  image: string;
  icon: LucideIcon;
  topics: string[];
  gradient: string;
}

export interface JournalEntry {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  fullStory: string[];
  image: string;
  gallery?: string[];
  gradient: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  initials: string;
  gradient: string;
}

export type CartItemKind = 'product' | 'course';

export interface CartItem {
  kind: CartItemKind;
  id: string;
  name: string;
  price: number;
  qty: number;
  image?: string;
  meta?: string;
}

export type ReportCategory =
  | 'Delivery Delay'
  | 'Product Not Received'
  | 'Installation Not Done'
  | 'Internal Hardware / Sensor Fault';

export type ReportStatus = 'Open' | 'In Progress' | 'Resolved';

export interface CustomerReport {
  id: string;
  customerName: string;
  category: ReportCategory;
  product: string;
  details: string;
  status: ReportStatus;
  timestamp: string;
}

export type EnquiryStatus = 'New' | 'Replied';

export interface CustomerEnquiry {
  id: string;
  name: string;
  email: string;
  phone?: string;
  topic: string;
  message: string;
  source: 'Enquiry Page' | 'Footer Form';
  status: EnquiryStatus;
  timestamp: string;
}

export interface CourseEnrollment {
  id: string;
  studentName: string;
  studentEmail: string;
  courseId: string;
  courseTitle: string;
  selectedMode: CourseMode;
  completion: number;
  attendancePresent?: number;
  attendanceTotal?: number;
  certificateIssued: boolean;
  certificateId?: string;
  query?: string;
  queryResolved?: boolean;
}

export const products: Product[] = [
  {
    id: 'p-balcony-wired',
    name: 'FarmJADU Balcony Basic Wired Kit',
    price: 1499,
    stock: 16,
    category: 'Wired',
    tagline: 'Wired (AC Adapter)',
    description:
      'Entry-level plug-and-play micro-drip kit for up to 6-8 balcony pots. Ideal for first-time urban growers who want reliable automated watering without any plumbing.',
    image: '/images/prod-balcony-wired.png',
    icon: Plug,
    features: ['6-8 pot coverage', 'AC adapter powered', 'Plug-and-play setup', 'Adjustable drip emitters'],
    specs: [
      { label: 'Power', value: '5V AC Adapter' },
      { label: 'Coverage', value: '6-8 pots' },
      { label: 'Tubing', value: '6mm micro-drip' },
      { label: 'Timer', value: 'Manual dial' },
      { label: 'Warranty', value: '12 months' },
    ],
    gradient: 'from-leaf-400 to-forest-700',
    badge: 'Best for beginners',
  },
  {
    id: 'p-balcony-solar',
    name: 'FarmJADU Balcony Solar Kit',
    price: 2499,
    stock: 7,
    category: 'Solar',
    tagline: 'Solar Powered',
    description:
      'Automated micro-drip tubing with an integrated solar controller for up to 10 potted terrace plants. Grid-independent, runs entirely on sunlight.',
    image: '/images/prod-balcony-solar.jpg',
    icon: Sun,
    features: ['10 plant coverage', 'Solar panel included', 'Auto moisture sensing', 'Grid-independent'],
    specs: [
      { label: 'Power', value: '5W Solar Panel' },
      { label: 'Coverage', value: '10 pots' },
      { label: 'Battery', value: '18650 Li-ion backup' },
      { label: 'Sensor', value: 'Capacitive moisture' },
      { label: 'Warranty', value: '18 months' },
    ],
    gradient: 'from-accent-400 to-leaf-600',
  },
  {
    id: 'p-home-garden-wired',
    name: 'FarmJADU Home Garden Wired Unit',
    price: 3299,
    stock: 14,
    category: 'Wired',
    tagline: 'Wired (AC/DC)',
    description:
      'Wall-mounted controller and solenoid valve for continuous automated lawn irrigation. Built for medium home gardens and lawns with reliable flow control.',
    image: '/images/prod-garden-wired.jpg',
    icon: Sprout,
    features: ['Wall-mounted controller', 'Solenoid valve', 'AC/DC dual input', 'Zone scheduling'],
    specs: [
      { label: 'Power', value: '12V AC/DC' },
      { label: 'Valve', value: '1" Solenoid' },
      { label: 'Zones', value: '2 zones' },
      { label: 'Schedule', value: '4 programs/day' },
      { label: 'Warranty', value: '24 months' },
    ],
    gradient: 'from-forest-500 to-tech-600',
  },
  {
    id: 'p-nursery-wireless',
    name: 'FarmJADU Nursery Wireless Hub',
    price: 6999,
    stock: 9,
    category: 'Wireless',
    tagline: 'Wireless',
    description:
      'Central wireless gateway with 2 remote sensor nodes for nurseries and rooftop farms. Monitor and control from your phone with real-time telemetry.',
    image: '/images/prod-nursery-wireless.jpg',
    icon: Radio,
    features: ['2 wireless sensor nodes', 'Phone app control', 'Real-time telemetry', 'LoRa long-range'],
    specs: [
      { label: 'Connectivity', value: 'LoRa 868MHz' },
      { label: 'Range', value: 'Up to 800m line-of-sight' },
      { label: 'Nodes', value: '2 included (expandable)' },
      { label: 'App', value: 'iOS / Android' },
      { label: 'Warranty', value: '24 months' },
    ],
    gradient: 'from-tech-400 to-forest-700',
    badge: 'Popular',
  },
  {
    id: 'p-agripro-field',
    name: 'FarmJADU AgriPro Solar Field Station',
    price: 14999,
    stock: 6,
    category: 'Solar',
    tagline: 'Fully Solar + Wireless',
    description:
      'Pole-mounted solar system with multiple wireless sensor stakes and long-range telemetry. Built for large agricultural fields and commercial farms.',
    image: '/images/prod-field-solar.jpg',
    icon: BatteryCharging,
    features: ['Pole-mounted solar', 'Multiple sensor stakes', 'Long-range telemetry', 'Cloud dashboard'],
    specs: [
      { label: 'Solar', value: '50W Panel + 12V battery' },
      { label: 'Sensors', value: '4 stakes (soil + ambient)' },
      { label: 'Telemetry', value: 'LoRa + GPRS fallback' },
      { label: 'Dashboard', value: 'Web + mobile cloud' },
      { label: 'Warranty', value: '36 months' },
    ],
    gradient: 'from-forest-800 to-tech-700',
    badge: 'Flagship',
  },
];

export const courses: Course[] = [
  {
    id: 'c-basic-electronics',
    title: 'Basic Electronic Components & Circuit Prototyping',
    mode: 'Hybrid',
    availableModes: ['Online', 'Hybrid', 'Offline'],
    modeDetail: 'Online · Hybrid · Offline (All 3 Modes)',
    duration: '4 weeks',
    fee: 1999,
    seats: 18,
    description:
      'Resistors, capacitors, transistors, multimeters & hands-on breadboard prototyping. Available in Online, Hybrid (Online + Offline Lab), and fully Offline modes.',
    image: '/images/course-electronics.jpg',
    icon: CircuitBoard,
    topics: ['Passive components', 'Semiconductors', 'Breadboard prototyping', 'Multimeter usage', 'Basic circuit analysis'],
    gradient: 'from-leaf-500 to-forest-700',
  },
  {
    id: 'c-matlab',
    title: 'MATLAB Programming & Engineering Simulation',
    mode: 'Online',
    availableModes: ['Online'],
    modeDetail: 'Online (Live + Recorded)',
    duration: '6 weeks',
    fee: 2999,
    seats: 24,
    description:
      'Simulation, 3D modeling, signal processing & control systems basics. Learn to model and simulate real engineering systems before building them.',
    image: '/images/course-matlab.jpg',
    icon: Calculator,
    topics: ['MATLAB syntax', 'Simulink modeling', 'Signal processing', 'Control systems', '3D visualization'],
    gradient: 'from-tech-500 to-forest-700',
  },
  {
    id: 'c-plc',
    title: 'Industrial PLC Programming & Automation',
    mode: 'Offline',
    availableModes: ['Offline'],
    modeDetail: 'Offline (In-Person)',
    duration: '6 weeks',
    fee: 3999,
    seats: 9,
    description:
      'Ladder logic, relays & industrial sensors/actuators. Master the building blocks of factory automation and industrial control.',
    image: '/images/course-plc.jpg',
    icon: Factory,
    topics: ['Ladder logic', 'Relays & timers', 'Industrial sensors', 'Actuator control', 'HMI basics'],
    gradient: 'from-forest-700 to-tech-600',
  },
];

export const initialEnrollments: CourseEnrollment[] = [
  {
    id: 'enr-101',
    studentName: 'Arjun Chatterjee',
    studentEmail: 'arjun.c@example.com',
    courseId: 'c-plc',
    courseTitle: 'Industrial PLC Programming & Automation',
    selectedMode: 'Offline',
    completion: 100,
    attendancePresent: 12,
    attendanceTotal: 12,
    certificateIssued: true,
    certificateId: 'FJ-PLC-2026-014',
    query: '',
    queryResolved: true,
  },
  {
    id: 'enr-102',
    studentName: 'Sneha Mondal',
    studentEmail: 'sneha.mondal@example.com',
    courseId: 'c-basic-electronics',
    courseTitle: 'Basic Electronic Components & Circuit Prototyping',
    selectedMode: 'Hybrid',
    completion: 75,
    attendancePresent: 6,
    attendanceTotal: 8,
    certificateIssued: false,
    query: 'Requesting Saturday afternoon lab slot for breadboard oscilloscope testing.',
    queryResolved: false,
  },
  {
    id: 'enr-103',
    studentName: 'Ritwik Das',
    studentEmail: 'ritwik.das@example.com',
    courseId: 'c-matlab',
    courseTitle: 'MATLAB Programming & Engineering Simulation',
    selectedMode: 'Online',
    completion: 100,
    certificateIssued: true,
    certificateId: 'FJ-MAT-2026-029',
    query: '',
    queryResolved: true,
  },
  {
    id: 'enr-104',
    studentName: 'Priyanka Ghosh',
    studentEmail: 'priyanka.g@example.com',
    courseId: 'c-basic-electronics',
    courseTitle: 'Basic Electronic Components & Circuit Prototyping',
    selectedMode: 'Offline',
    completion: 60,
    attendancePresent: 5,
    attendanceTotal: 8,
    certificateIssued: false,
    query: '',
    queryResolved: true,
  },
  {
    id: 'enr-105',
    studentName: 'Debashis Sen',
    studentEmail: 'debashis.sen@example.com',
    courseId: 'c-plc',
    courseTitle: 'Industrial PLC Programming & Automation',
    selectedMode: 'Offline',
    completion: 45,
    attendancePresent: 5,
    attendanceTotal: 12,
    certificateIssued: false,
    query: 'Need clarification on TON/TOF timer rung latching in Module 3.',
    queryResolved: false,
  },
  {
    id: 'enr-106',
    studentName: 'Ananya Roy',
    studentEmail: 'ananya.roy@example.com',
    courseId: 'c-basic-electronics',
    courseTitle: 'Basic Electronic Components & Circuit Prototyping',
    selectedMode: 'Online',
    completion: 90,
    certificateIssued: false,
    query: '',
    queryResolved: true,
  },
];

export const journals: JournalEntry[] = [
  {
    id: 'j-1',
    title: 'Times of India Feature: 184-Yr-Old Eden Gardens Pilot',
    category: 'Press Coverage',
    date: '15 Nov 2026',
    readTime: '5 min read',
    excerpt:
      'Media coverage of the 850 sq. ft. sensor-based automated irrigation and bio-fertilizer pilot at Eden Gardens, Kolkata.',
    fullStory: [
      'Featured in The Times of India, our landmark field deployment at Kolkata’s iconic 184-year-old Eden Gardens demonstrated how real-time soil moisture sensing and automated micro-irrigation transform large-scale turf and horticulture maintenance.',
      'Across an 850 sq. ft. dedicated trial zone, embedded moisture probes continuously monitored root-zone hydration levels and triggered precision watering only when soil moisture dipped below optimal thresholds.',
      'The pilot eliminated manual over-watering, maintained uniform soil health throughout seasonal temperature swings, and validated FarmJADU’s closed-loop irrigation architecture in a high-profile public venue.',
    ],
    image: '/images/press-eden.jpg',
    gradient: 'from-leaf-400 to-forest-700',
  },
  {
    id: 'j-2',
    title: 'SABITA Bio-Fertilizer & Precision Nutrient Trial',
    category: 'Field Trial',
    date: '28 Oct 2026',
    readTime: '6 min read',
    excerpt:
      'Controlled dilution and sensor-guided irrigation tested at Eden Gardens on Ruellia, Tulsi, and Petunia — measuring growth response under precision nutrient delivery.',
    fullStory: [
      'In collaboration with SABITA, our team conducted a structured multi-species horticultural study at Eden Gardens evaluating controlled bio-fertilizer dilution paired with sensor-regulated drip irrigation.',
      'Test beds of Ruellia, Tulsi, and Petunia were monitored over consecutive growth cycles comparing automated moisture-and-nutrient dosing against traditional manual watering schedules.',
      'Results confirmed healthier foliage density, zero nutrient runoff, and substantial reductions in daily water consumption—proving that precision fertigation works seamlessly for sensitive ornamental and medicinal plants.',
    ],
    image: '/images/trial-sabita.jpg',
    gradient: 'from-tech-400 to-forest-700',
  },
  {
    id: 'j-3',
    title: 'Stage 1 Urban Rooftop Deployment',
    category: 'Deployment',
    date: '12 Oct 2026',
    readTime: '4 min read',
    excerpt:
      'Automated smart irrigation implementation at Dr. Kalyan Sen’s rooftop garden in Kolkata — our first urban residential deployment of the Balcony Solar Kit platform.',
    fullStory: [
      'Our Stage 1 residential field deployment brought full closed-loop smart irrigation to Dr. Kalyan Sen’s terrace garden in Kolkata, automating daily care across multiple terracotta and planter pots.',
      'The installation integrated capacitive soil moisture probes inserted directly into individual pot root zones, a weather-protected controller enclosure, and a solenoid-regulated distribution manifold connected to the rooftop water line.',
      'Since commissioning, the system has autonomously maintained ideal moisture levels across diverse potted plants without daily manual intervention—forming the blueprint for FarmJADU’s commercial Balcony and Home Garden kits.',
    ],
    image: '/images/trial-rooftop-1.jpg',
    gallery: [
      '/images/trial-rooftop-1.jpg',
      '/images/trial-rooftop-2.jpg',
      '/images/trial-rooftop-3.jpg',
      '/images/trial-rooftop-4.jpg',
    ],
    gradient: 'from-accent-400 to-leaf-600',
  },
];

export const team: TeamMember[] = [
  {
    id: 't-1',
    name: 'Dr. Ratna Ghosh',
    role: 'Co-Founder & Principal Systems Advisor (Instrumentation & Control)',
    bio: 'Guides FarmJADU’s research in instrumentation, sensing, and precision irrigation systems.',
    image: '/images/team-ratna.jpg',
    initials: 'RG',
    gradient: 'from-forest-700 to-leaf-500',
  },
  {
    id: 't-2',
    name: 'Dr. Sourav Sarkar',
    role: 'Co-Founder & Technical Lead (Automation & Embedded Systems)',
    bio: 'Leads the automation and control systems research underpinning FarmJADU’s irrigation controllers.',
    image: '/images/team-sourav.jpg',
    initials: 'SS',
    gradient: 'from-tech-500 to-forest-700',
  },
  {
    id: 't-3',
    name: 'Dr. Aditi Bhattacharya',
    role: 'Co-Founder & Sensor Systems Specialist',
    bio: 'Bridges soil science and sensor engineering for the Eden Gardens bio-fertilizer pilot program.',
    image: '/images/team-aditi.jpg',
    initials: 'AB',
    gradient: 'from-leaf-500 to-tech-600',
  },
  {
    id: 't-4',
    name: 'Dr. Somali Nandy',
    role: 'Co-Founder & Agritech Solutions Specialist',
    bio: 'Drives field trials and data analysis for sensor-guided nutrient and moisture delivery.',
    image: '/images/team-somali.jpg',
    initials: 'SN',
    gradient: 'from-forest-700 to-tech-500',
  },
  {
    id: 't-5',
    name: 'Joydeep Maji',
    role: 'Product Manager, Mahindra Auto',
    bio: 'Brings industrial product management expertise to FarmJADU’s hardware roadmap and manufacturing.',
    image: '/images/team-joydeep.jpg',
    initials: 'JM',
    gradient: 'from-accent-500 to-forest-700',
  },
  {
    id: 't-6',
    name: 'Mrinmay Tarafdar',
    role: 'Associate Consultant, PwC IN',
    bio: 'Advises on strategy, operations, and go-to-market scaling for FarmJADU’s agritech platform.',
    image: '/images/team-mrinmay.jpg',
    initials: 'MT',
    gradient: 'from-tech-600 to-forest-800',
  },
];

export const stats = [
  {
    value: '1.9B',
    label: 'Urban dwellers face seasonal water shortages by 2050',
    icon: Droplets,
  },
  {
    value: '48%',
    label: 'Farmers cite rising input costs killing margins',
    icon: Calculator,
  },
  {
    value: '15%',
    label: 'Annual GDP loss caused by soil & water depletion',
    icon: Leaf,
  },
];

export const advantages = [
  {
    title: 'Grid-independent & Solar-powered',
    description: 'Every system runs on sunlight — no wiring, no electricity bills, no downtime during outages.',
    icon: Sun,
  },
  {
    title: 'Real-time sensing',
    description: 'Capacitive moisture sensors and ambient probes feed live data to your phone or cloud dashboard.',
    icon: Cpu,
  },
  {
    title: 'Balcony pots to large fields',
    description: 'The same platform scales from a 6-pot balcony kit to a pole-mounted multi-acre field station.',
    icon: Sprout,
  },
];

export const formatINR = (n: number) =>
  '₹' + n.toLocaleString('en-IN');
export interface HealthcareProduct {
  id: string;
  name: string;
  subtitle: string;
  domainTag: string;
  description: string;
  highlights: string[];
  specs: ProductSpec[];
  icon: LucideIcon;
  gradient: string;
  status: 'Coming Soon';
}

export const healthcareProducts: HealthcareProduct[] = [
  {
    id: 'hc-dermal-wellness',
    name: 'Differential Dermal Potential Health & Mental Wellness Monitor',
    subtitle: 'Biopotential Diagnostics & Music Therapy Assessment',
    domainTag: 'Mental Health & Bio-Signals',
    description:
      'Captures high-resolution differential dermal potential signals through a Data Acquisition (DAQ) system and serial terminal interface to evaluate physiological and mental health states—paired with structured music therapy sessions to measure and compare post-therapy recovery.',
    highlights: [
      'Differential dermal potential acquisition via precision DAQ hardware',
      'Real-time serial terminal data logging & baseline stress profiling',
      'Integrated music therapy protocol with pre- vs. post-therapy signal tracking',
      'Non-invasive skin-surface sensing designed for mental wellness insights',
    ],
    specs: [
      { label: 'Sensing', value: 'Differential Dermal' },
      { label: 'Acquisition', value: 'DAQ + Serial Terminal' },
      { label: 'Therapy Loop', value: 'Music Therapy Sync' },
      { label: 'Availability', value: 'Coming Soon' },
    ],
    icon: Activity,
    gradient: 'from-tech-700 via-forest-800 to-forest-950',
    status: 'Coming Soon',
  },
  {
    id: 'hc-dermal-semg',
    name: 'Differential Dermal Potential SEMG System',
    subtitle: 'Neuromuscular Biopotential Mapping & Motion Mimicking',
    domainTag: 'SEMG & Rehabilitation',
    description:
      'Detects subtle variations in differential dermal potential to decode neuromuscular activation and mimic real-time body-part movements—engineered for rehabilitation, neuro-motor feedback, and intuitive human–machine interfaces.',
    highlights: [
      'High-sensitivity differential dermal potential SEMG signal capture',
      'Real-time body-part movement mimicking & motor-intent mapping',
      'Designed for rehabilitation, prosthetics & gesture-controlled interfaces',
      'Low-noise biopotential conditioning for reliable motion tracking',
    ],
    specs: [
      { label: 'Modality', value: 'Surface SEMG' },
      { label: 'Output', value: 'Motion Mimicking' },
      { label: 'Use Case', value: 'Rehab & Motion' },
      { label: 'Availability', value: 'Coming Soon' },
    ],
    icon: Cpu,
    gradient: 'from-forest-800 via-leaf-800 to-tech-800',
    status: 'Coming Soon',
  },
  {
    id: 'hc-bladder-pressure',
    name: 'Urinary Bladder Pressure Sensing System',
    subtitle: 'Biomimetic Pressure Sensing & Voiding Alert System',
    domainTag: 'Urological Bio-Sensing',
    description:
      'Models human urinary bladder filling dynamics through continuous precision pressure sensing—delivering timely, discreet notifications to help individuals who experience reduced or impaired bladder fullness sensation.',
    highlights: [
      'Continuous pressure sensing modeling urinary bladder filling behavior',
      'Smart threshold alerts to notify users before urgency or discomfort',
      'Built specifically for individuals with impaired sensory bladder feedback',
      'Compact, patient-friendly biomedical instrumentation architecture',
    ],
    specs: [
      { label: 'Principle', value: 'Pressure Sensing' },
      { label: 'Function', value: 'Biomimetic Modeling' },
      { label: 'Alerting', value: 'Threshold Notify' },
      { label: 'Availability', value: 'Coming Soon' },
    ],
    icon: Droplets,
    gradient: 'from-forest-900 via-tech-800 to-leaf-800',
    status: 'Coming Soon',
  },
];