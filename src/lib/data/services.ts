import type { BillingOption } from "@/lib/service-pricing";

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
  features: string[];
  availability: string;
  startingFrom: string;
  /** Explicit day/monthly pricing; auto-derived from startingFrom when omitted */
  pricing?: BillingOption[];
}

export interface ServiceCategory {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  heroImage: string;
  cardImage: string;
  icon: string;
  serviceCount: number;
  benefits: string[];
  whyChoose: string[];
  services: ServiceItem[];
}

export const heroStats = [
  { label: "Cities", value: 50, suffix: "+" },
  { label: "Employees", value: 5000, suffix: "+" },
  { label: "Completed Services", value: 10000, suffix: "+" },
  { label: "Customer Support", value: 24, suffix: "/7" },
  { label: "Customer Satisfaction", value: 98, suffix: "%" },
];

export const fastResponseBadges = [
  { icon: "Zap", text: "Instant Request Confirmation" },
  { icon: "Clock", text: "Response Within Minutes" },
  { icon: "MapPin", text: "Professional Staff Across India" },
  { icon: "Building2", text: "Trusted Corporate Services" },
  { icon: "BadgeCheck", text: "Verified Employees" },
  { icon: "Headphones", text: "24×7 Customer Support" },
];

export const serviceCategories: ServiceCategory[] = [
  {
    id: "security",
    slug: "security-services",
    title: "Security Services",
    shortDescription: "Professional armed & unarmed security for every environment",
    description:
      "Rakshak Connect provides PSARA-licensed, background-verified security personnel for corporate offices, industries, hospitals, schools, residential complexes, and high-profile events across India.",
    heroImage: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=1920&q=85&auto=format&fit=crop",
    cardImage: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=85&auto=format&fit=crop",
    icon: "Shield",
    serviceCount: 9,
    benefits: ["PSARA Licensed", "Background Verified", "24/7 Deployment", "Insurance Covered"],
    whyChoose: [
      "5000+ trained security professionals nationwide",
      "Rapid deployment within 24-48 hours",
      "Advanced surveillance & access control integration",
      "Dedicated account managers for enterprise clients",
    ],
    services: [
      { id: "security-guard", title: "Security Guard", description: "Trained guards for commercial and residential premises with round-the-clock vigilance.", image: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=600&q=80", features: ["24/7 Coverage", "Access Control", "Patrol Rounds", "Incident Reporting"], availability: "Available in 50+ cities", startingFrom: "₹18,000/mo" },
      { id: "lady-security", title: "Lady Security Guard", description: "Female security personnel for sensitive environments, schools, and corporate offices.", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80", features: ["Female Staff", "Sensitive Areas", "Screening", "Escort Services"], availability: "Available in 40+ cities", startingFrom: "₹20,000/mo" },
      { id: "industrial-security", title: "Industrial Security", description: "Specialized security for factories, plants, and manufacturing units.", image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&q=80", features: ["Perimeter Security", "Asset Protection", "Shift Management", "Emergency Response"], availability: "Available in 35+ cities", startingFrom: "₹22,000/mo" },
      { id: "corporate-security", title: "Corporate Security", description: "Premium security solutions for office buildings and business parks.", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80", features: ["Lobby Management", "Visitor Screening", "CCTV Monitoring", "Executive Protection"], availability: "Available in 50+ cities", startingFrom: "₹25,000/mo" },
      { id: "residential-security", title: "Residential Security", description: "Gate management and patrol services for housing societies and apartments.", image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&q=80", features: ["Gate Management", "Visitor Logs", "Night Patrol", "Emergency SOS"], availability: "Available in 45+ cities", startingFrom: "₹15,000/mo" },
      { id: "hospital-security", title: "Hospital Security", description: "Healthcare-focused security with patient safety and crowd management expertise.", image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&q=80", features: ["Crowd Control", "ER Security", "Patient Safety", "Ambulance Access"], availability: "Available in 30+ cities", startingFrom: "₹24,000/mo" },
      { id: "school-security", title: "School Security", description: "Child-safe security personnel trained for educational institutions.", image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&q=80", features: ["Child Safety", "Parent Verification", "Perimeter Watch", "Emergency Drills"], availability: "Available in 40+ cities", startingFrom: "₹16,000/mo" },
      { id: "event-security", title: "Event Security", description: "Crowd management and VIP protection for conferences, weddings, and concerts.", image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80", features: ["Crowd Management", "VIP Escort", "Entry Control", "Emergency Planning"], availability: "Available Pan-India", startingFrom: "₹8,000/day" },
      { id: "vip-security", title: "VIP Security", description: "Close protection officers for executives, celebrities, and dignitaries.", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&q=80", features: ["Close Protection", "Threat Assessment", "Travel Security", "Confidential Service"], availability: "Available Pan-India", startingFrom: "₹35,000/mo" },
    ],
  },
  {
    id: "housekeeping",
    slug: "housekeeping",
    title: "Housekeeping",
    shortDescription: "Spotless environments with trained cleaning professionals",
    description:
      "From daily office cleaning to deep sanitization, our housekeeping teams maintain the highest hygiene standards for corporates, hospitals, hotels, and residential complexes.",
    heroImage: "https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?w=1920&q=85&auto=format&fit=crop",
    cardImage: "https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?w=800&q=85&auto=format&fit=crop",
    icon: "Sparkles",
    serviceCount: 6,
    benefits: ["Eco-Friendly Products", "Trained Staff", "Quality Audits", "Flexible Schedules"],
    whyChoose: ["Hospital-grade sanitization protocols", "Customizable cleaning schedules", "Supervisor-led quality checks", "Green cleaning options available"],
    services: [
      { id: "office-cleaning", title: "Office Cleaning", description: "Daily and periodic cleaning for corporate offices and co-working spaces.", image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=600&q=80", features: ["Desk Sanitization", "Floor Mopping", "Restroom Cleaning", "Waste Disposal"], availability: "Available in 50+ cities", startingFrom: "₹12,000/mo" },
      { id: "deep-cleaning", title: "Deep Cleaning", description: "Intensive cleaning for move-ins, renovations, and periodic deep cleans.", image: "https://images.unsplash.com/photo-1585421514738-01798e06ad56?w=600&q=80", features: ["Carpet Shampooing", "Window Cleaning", "AC Duct Cleaning", "Furniture Care"], availability: "Available Pan-India", startingFrom: "₹5,000/visit" },
      { id: "hospital-housekeeping", title: "Hospital Housekeeping", description: "Infection-control focused cleaning for healthcare facilities.", image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&q=80", features: ["Bio-Waste Handling", "OT Cleaning", "Ward Sanitization", "ICU Protocols"], availability: "Available in 30+ cities", startingFrom: "₹20,000/mo" },
      { id: "hotel-housekeeping", title: "Hotel Housekeeping", description: "Guest room and common area housekeeping for hospitality sector.", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80", features: ["Room Service", "Linen Management", "Lobby Cleaning", "Banquet Support"], availability: "Available in 25+ cities", startingFrom: "₹18,000/mo" },
      { id: "residential-cleaning", title: "Residential Cleaning", description: "Society and apartment cleaning with dedicated housekeeping staff.", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80", features: ["Common Area Cleaning", "Lift Maintenance", "Garden Upkeep", "Pest Control"], availability: "Available in 45+ cities", startingFrom: "₹10,000/mo" },
      { id: "industrial-cleaning", title: "Industrial Cleaning", description: "Heavy-duty cleaning for warehouses, factories, and production floors.", image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&q=80", features: ["Floor Scrubbing", "Machinery Cleaning", "Hazardous Waste", "High-Reach Cleaning"], availability: "Available in 35+ cities", startingFrom: "₹15,000/mo" },
    ],
  },
  {
    id: "manpower",
    slug: "manpower-supply",
    title: "Manpower Supply",
    shortDescription: "Skilled workforce deployed anywhere in India",
    description: "Deploy verified, skilled and semi-skilled manpower for projects, factories, warehouses, and seasonal requirements with full compliance.",
    heroImage: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1920&q=85&auto=format&fit=crop",
    cardImage: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=85&auto=format&fit=crop",
    icon: "Users",
    serviceCount: 6,
    benefits: ["PF/ESI Compliant", "Skill Verified", "Rapid Deployment", "Replacement Guarantee"],
    whyChoose: ["Background-verified workforce pool", "Same-day deployment in metro cities", "Full statutory compliance", "Dedicated workforce managers"],
    services: [
      { id: "skilled-labor", title: "Skilled Labor", description: "Certified skilled workers for manufacturing and construction projects.", image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80", features: ["Trade Certified", "Safety Trained", "Project Ready", "Supervised Teams"], availability: "Available Pan-India", startingFrom: "₹800/day" },
      { id: "semi-skilled", title: "Semi-Skilled Workers", description: "Reliable semi-skilled manpower for production lines and assembly.", image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=600&q=80", features: ["Production Line", "Packaging", "Loading/Unloading", "Quality Check"], availability: "Available in 40+ cities", startingFrom: "₹600/day" },
      { id: "warehouse-staff", title: "Warehouse Staff", description: "Pickers, packers, and inventory handlers for logistics operations.", image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&q=80", features: ["Inventory Management", "Forklift Ops", "Order Picking", "Dispatch Support"], availability: "Available in 35+ cities", startingFrom: "₹700/day" },
      { id: "factory-workers", title: "Factory Workers", description: "Production floor workers for manufacturing and assembly units.", image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&q=80", features: ["Shift Workers", "Machine Ops", "Assembly Line", "Quality Control"], availability: "Available in 30+ cities", startingFrom: "₹650/day" },
      { id: "construction-labor", title: "Construction Labor", description: "Masons, helpers, and construction workforce for building projects.", image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=600&q=80", features: ["Masons", "Helpers", "Scaffolding", "Site Supervision"], availability: "Available Pan-India", startingFrom: "₹750/day" },
      { id: "contract-staff", title: "Contract Staff", description: "Flexible contract staffing for seasonal and project-based requirements.", image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&q=80", features: ["Flexible Terms", "Bulk Hiring", "Quick Onboarding", "Payroll Managed"], availability: "Available Pan-India", startingFrom: "Custom Quote" },
    ],
  },
  {
    id: "technical",
    slug: "technical-services",
    title: "Technical Services",
    shortDescription: "Expert technicians for every maintenance need",
    description: "Certified electricians, plumbers, AC technicians, and IT support professionals available on-demand or on contract across India.",
    heroImage: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1920&q=85&auto=format&fit=crop",
    cardImage: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&q=85&auto=format&fit=crop",
    icon: "Wrench",
    serviceCount: 5,
    benefits: ["Certified Technicians", "Same-Day Service", "Warranty on Work", "Transparent Pricing"],
    whyChoose: ["Licensed and insured technicians", "Digital service tracking", "AMC packages available", "Emergency response teams"],
    services: [
      { id: "electrician", title: "Electrician", description: "Licensed electricians for wiring, repairs, and electrical maintenance.", image: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=600&q=80", features: ["Wiring", "Panel Repair", "Lighting", "Safety Audit"], availability: "Available in 45+ cities", startingFrom: "₹500/visit" },
      { id: "plumber", title: "Plumber", description: "Professional plumbing services for commercial and residential properties.", image: "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=600&q=80", features: ["Pipe Repair", "Leak Fix", "Installation", "Drain Cleaning"], availability: "Available in 40+ cities", startingFrom: "₹450/visit" },
      { id: "ac-technician", title: "AC Technician", description: "AC installation, servicing, and repair by certified HVAC technicians.", image: "https://images.unsplash.com/photo-1631545806609-95a5b5d06379?w=600&q=80", features: ["Installation", "Servicing", "Gas Refill", "AMC Plans"], availability: "Available in 50+ cities", startingFrom: "₹600/visit" },
      { id: "carpenter", title: "Carpenter", description: "Skilled carpenters for furniture repair, installation, and custom work.", image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=600&q=80", features: ["Furniture Repair", "Modular Install", "Custom Work", "Door/Window Fix"], availability: "Available in 35+ cities", startingFrom: "₹550/visit" },
      { id: "it-support", title: "IT Support", description: "On-site IT support for network, hardware, and infrastructure issues.", image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=600&q=80", features: ["Network Setup", "Hardware Repair", "Server Support", "Help Desk"], availability: "Available in 30+ cities", startingFrom: "₹1,200/visit" },
    ],
  },
  {
    id: "facility",
    slug: "facility-management",
    title: "Facility Management",
    shortDescription: "End-to-end facility operations management",
    description: "Comprehensive facility management covering HVAC, electrical, plumbing, landscaping, and space management for large campuses and buildings.",
    heroImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=85&auto=format&fit=crop",
    cardImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=85&auto=format&fit=crop",
    icon: "Building2",
    serviceCount: 5,
    benefits: ["Single Point Contact", "SLA Guaranteed", "Cost Optimization", "Digital Reporting"],
    whyChoose: ["Integrated FM solutions", "IoT-enabled monitoring", "Dedicated facility managers", "ISO-certified processes"],
    services: [
      { id: "integrated-fm", title: "Integrated Facility Management", description: "Complete FM solution covering all building operations and maintenance.", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80", features: ["Soft Services", "Hard Services", "Help Desk", "Vendor Management"], availability: "Available Pan-India", startingFrom: "Custom Quote" },
      { id: "hvac-maintenance", title: "HVAC Maintenance", description: "Preventive and corrective maintenance for heating, ventilation, and AC systems.", image: "https://images.unsplash.com/photo-1631545806609-95a5b5d06379?w=600&q=80", features: ["AMC Contracts", "Chiller Plants", "AHU Maintenance", "Energy Audit"], availability: "Available in 40+ cities", startingFrom: "₹25,000/mo" },
      { id: "electrical-fm", title: "Electrical Maintenance", description: "Electrical infrastructure management for commercial buildings.", image: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=600&q=80", features: ["DG Sets", "Transformers", "Panel Boards", "Energy Mgmt"], availability: "Available in 45+ cities", startingFrom: "₹20,000/mo" },
      { id: "landscaping", title: "Landscaping & Horticulture", description: "Garden maintenance, landscaping, and horticulture services.", image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&q=80", features: ["Lawn Care", "Plant Maintenance", "Irrigation", "Seasonal Planting"], availability: "Available in 35+ cities", startingFrom: "₹8,000/mo" },
      { id: "pest-control", title: "Pest Control", description: "Professional pest management for commercial and residential properties.", image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&q=80", features: ["Termite Control", "Rodent Control", "Fumigation", "AMC Plans"], availability: "Available Pan-India", startingFrom: "₹3,000/visit" },
    ],
  },
  {
    id: "staffing",
    slug: "corporate-staffing",
    title: "Corporate Staffing",
    shortDescription: "Professional staff for your front office and operations",
    description: "Deploy receptionists, admin staff, drivers, and office assistants trained in corporate etiquette and professional standards.",
    heroImage: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=1920&q=85&auto=format&fit=crop",
    cardImage: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&q=85&auto=format&fit=crop",
    icon: "Briefcase",
    serviceCount: 5,
    benefits: ["Corporate Trained", "Presentable Staff", "Quick Replacement", "Background Verified"],
    whyChoose: ["Professionally groomed staff", "English-speaking personnel", "Uniform and ID provided", "Flexible contract terms"],
    services: [
      { id: "receptionist", title: "Receptionist", description: "Professional front desk staff for corporate offices and business centers.", image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&q=80", features: ["Visitor Management", "Call Handling", "Mail Management", "Meeting Room Coord"], availability: "Available in 50+ cities", startingFrom: "₹18,000/mo" },
      { id: "admin-staff", title: "Admin Staff", description: "Office assistants and administrative support personnel.", image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&q=80", features: ["Data Entry", "Filing", "Coordination", "Travel Booking"], availability: "Available in 45+ cities", startingFrom: "₹15,000/mo" },
      { id: "driver", title: "Professional Driver", description: "Verified, experienced drivers for executives and company vehicles.", image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=600&q=80", features: ["Licensed Drivers", "Route Knowledge", "Vehicle Care", "Confidential"], availability: "Available in 40+ cities", startingFrom: "₹20,000/mo" },
      { id: "office-boy", title: "Office Assistant", description: "Support staff for pantry, courier, and general office assistance.", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80", features: ["Pantry Service", "Courier Handling", "Stationery Mgmt", "Meeting Setup"], availability: "Available in 50+ cities", startingFrom: "₹12,000/mo" },
      { id: "data-entry", title: "Data Entry Operator", description: "Skilled data entry operators for back-office operations.", image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=600&q=80", features: ["MS Office", "ERP Systems", "Accuracy Focus", "Volume Processing"], availability: "Available in 35+ cities", startingFrom: "₹14,000/mo" },
    ],
  },
];

export function getCategoryBySlug(slug: string): ServiceCategory | undefined {
  return serviceCategories.find((c) => c.slug === slug);
}

export function getAllCategorySlugs(): string[] {
  return serviceCategories.map((c) => c.slug);
}

export function getServiceById(categorySlug: string, serviceId: string) {
  const category = getCategoryBySlug(categorySlug);
  return category?.services.find((s) => s.id === serviceId);
}
