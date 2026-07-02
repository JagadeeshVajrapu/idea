export * from "./services";
export * from "./content";

export const companyStats = [
  { label: "Clients", value: 500, suffix: "+" },
  { label: "Cities", value: 50, suffix: "+" },
  { label: "Employees", value: 5000, suffix: "+" },
  { label: "Completed Projects", value: 10000, suffix: "+" },
];

export const industries = [
  { id: "healthcare", title: "Healthcare", description: "Hospitals, clinics, and medical facilities", image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&q=80", icon: "HeartPulse" },
  { id: "manufacturing", title: "Manufacturing", description: "Factories and production units", image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&q=80", icon: "Factory" },
  { id: "education", title: "Education", description: "Schools, colleges, and universities", image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&q=80", icon: "GraduationCap" },
  { id: "residential", title: "Residential", description: "Apartments and housing societies", image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&q=80", icon: "Home" },
  { id: "corporate", title: "Corporate", description: "Office buildings and business parks", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80", icon: "Building" },
  { id: "government", title: "Government", description: "Public sector and civic infrastructure", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80", icon: "Landmark" },
  { id: "hospitality", title: "Hospitality", description: "Hotels, resorts, and restaurants", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80", icon: "Hotel" },
  { id: "retail", title: "Retail", description: "Malls, stores, and shopping centers", image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&q=80", icon: "ShoppingBag" },
  { id: "warehousing", title: "Warehousing", description: "Logistics and storage facilities", image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&q=80", icon: "Warehouse" },
  { id: "it-parks", title: "IT Parks", description: "Tech campuses and co-working spaces", image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=600&q=80", icon: "Monitor" },
];

export const whyChooseUs = [
  { title: "Pan-India Presence", description: "Operations across 50+ cities with localized teams and rapid deployment capabilities.", icon: "MapPin" },
  { title: "Trained Professionals", description: "Rigorous background verification and skill training for every deployed personnel.", icon: "Award" },
  { title: "24/7 Support", description: "Round-the-clock customer support and emergency response teams at your service.", icon: "Headphones" },
  { title: "Compliance Ready", description: "Full statutory compliance with labor laws, PF, ESI, and industry certifications.", icon: "FileCheck" },
  { title: "Technology Driven", description: "Digital platform for real-time tracking, reporting, and service management.", icon: "Cpu" },
  { title: "Custom Solutions", description: "Tailored service packages designed to meet your specific operational needs.", icon: "Settings" },
];

export const testimonials = [
  { name: "Rajesh Kumar", role: "Facility Manager, Tata Steel", content: "Rakshak has transformed our facility management operations. Their professionalism and attention to detail is unmatched.", avatar: "RK", rating: 5 },
  { name: "Priya Sharma", role: "HR Director, Infosys", content: "We've been partnering with Rakshak for 5 years. Their manpower supply quality and compliance standards are exceptional.", avatar: "PS", rating: 5 },
  { name: "Amit Patel", role: "Operations Head, Apollo Hospitals", content: "The housekeeping and security teams deployed by Rakshak maintain the highest standards of hygiene and safety.", avatar: "AP", rating: 5 },
  { name: "Sneha Reddy", role: "Admin Manager, Wipro", content: "RSMP platform makes service requests seamless. Real-time tracking and quick response times have improved our efficiency.", avatar: "SR", rating: 5 },
];

export const partners = [
  "Tata Group", "Reliance", "Infosys", "Wipro", "Apollo", "Mahindra", "L&T", "Godrej", "HCL", "Adani",
];

export const timeline = [
  { year: "2008", title: "Founded", description: "Rakshak Security Services established in Mumbai with 50 employees." },
  { year: "2012", title: "Expansion", description: "Expanded to 10 cities across Maharashtra and Gujarat." },
  { year: "2016", title: "Diversification", description: "Added housekeeping and facility management verticals." },
  { year: "2019", title: "Pan-India", description: "Reached 30+ cities with 3000+ employees nationwide." },
  { year: "2022", title: "Digital Transformation", description: "Launched RSMP platform for digital service management." },
  { year: "2025", title: "Industry Leader", description: "500+ clients, 50+ cities, and 5000+ employees strong." },
];

export const certifications = [
  "ISO 9001:2015", "ISO 14001:2015", "OHSAS 18001", "PSARA Licensed", "MSME Registered", "GST Compliant",
];

export const branchLocations = [
  { city: "Mumbai", address: "Andheri East, Mumbai - 400069", phone: "+91 22 4567 8900" },
  { city: "Delhi NCR", address: "Gurgaon Sector 44, Haryana - 122003", phone: "+91 124 456 7890" },
  { city: "Bangalore", address: "Whitefield, Bangalore - 560066", phone: "+91 80 4567 8901" },
  { city: "Chennai", address: "OMR, Chennai - 600096", phone: "+91 44 4567 8902" },
  { city: "Hyderabad", address: "HITEC City, Hyderabad - 500081", phone: "+91 40 4567 8903" },
  { city: "Pune", address: "Hinjewadi, Pune - 411057", phone: "+91 20 4567 8904" },
];

export const serviceRequests = [
  { id: "RSK-2025-001", service: "Corporate Security", category: "Security Services", date: "2025-06-28", preferredDate: "2025-07-05", location: "Mumbai", status: "pending" as const, description: "24/7 security for corporate office", timeline: ["submitted", "reviewing"] as const },
  { id: "RSK-2025-002", service: "Office Cleaning", category: "Housekeeping", date: "2025-06-25", preferredDate: "2025-06-30", location: "Delhi", status: "approved" as const, description: "Daily cleaning for 5-floor building", timeline: ["submitted", "reviewing", "approved", "assigned"] as const },
  { id: "RSK-2025-003", service: "Integrated FM", category: "Facility Management", date: "2025-06-20", preferredDate: "2025-06-22", location: "Bangalore", status: "completed" as const, description: "Complete FM for tech park", timeline: ["submitted", "reviewing", "approved", "assigned", "in-progress", "completed"] as const },
  { id: "RSK-2025-004", service: "Skilled Labor", category: "Manpower Supply", date: "2025-06-18", preferredDate: "2025-06-20", location: "Chennai", status: "completed" as const, description: "50 skilled workers for project", timeline: ["submitted", "reviewing", "approved", "assigned", "in-progress", "completed"] as const },
  { id: "RSK-2025-005", service: "AC Technician", category: "Technical Services", date: "2025-06-15", preferredDate: "2025-06-18", location: "Hyderabad", status: "cancelled" as const, description: "AC maintenance contract", timeline: ["submitted", "cancelled"] as const },
  { id: "RSK-2025-006", service: "Receptionist", category: "Corporate Staffing", date: "2025-06-10", preferredDate: "2025-06-15", location: "Pune", status: "approved" as const, description: "Front desk and admin staff", timeline: ["submitted", "reviewing", "approved"] as const },
];

export const monthlyRequests = [
  { month: "Jan", requests: 45 },
  { month: "Feb", requests: 52 },
  { month: "Mar", requests: 48 },
  { month: "Apr", requests: 61 },
  { month: "May", requests: 55 },
  { month: "Jun", requests: 68 },
];

export const serviceDistribution = [
  { name: "Security", value: 35, color: "#1E40AF" },
  { name: "Housekeeping", value: 25, color: "#38BDF8" },
  { name: "Facility Mgmt", value: 20, color: "#10B981" },
  { name: "Manpower", value: 12, color: "#F97316" },
  { name: "Technical", value: 8, color: "#EF4444" },
];

export const adminStats = {
  todayRequests: 24,
  pendingRequests: 18,
  totalCustomers: 523,
  revenue: "₹2.4Cr",
};

export const recentCustomers = [
  { name: "Tata Consultancy", email: "facility@tcs.com", joined: "2025-06-28", requests: 12 },
  { name: "Apollo Hospitals", email: "ops@apollo.com", joined: "2025-06-27", requests: 8 },
  { name: "Infosys Ltd", email: "admin@infosys.com", joined: "2025-06-26", requests: 15 },
  { name: "Mahindra Group", email: "fm@mahindra.com", joined: "2025-06-25", requests: 6 },
  { name: "Wipro Technologies", email: "hr@wipro.com", joined: "2025-06-24", requests: 9 },
];

export const indiaBranches = [
  { city: "Mumbai", lat: 19.076, lng: 72.8777 },
  { city: "Delhi", lat: 28.6139, lng: 77.209 },
  { city: "Bangalore", lat: 12.9716, lng: 77.5946 },
  { city: "Chennai", lat: 13.0827, lng: 80.2707 },
  { city: "Hyderabad", lat: 17.385, lng: 78.4867 },
  { city: "Pune", lat: 18.5204, lng: 73.8567 },
  { city: "Kolkata", lat: 22.5726, lng: 88.3639 },
  { city: "Ahmedabad", lat: 23.0225, lng: 72.5714 },
];

export const notifications = [
  { id: 1, title: "Request Approved", message: "Your security service request RSK-2025-002 has been approved.", time: "2 hours ago", read: false },
  { id: 2, title: "Service Completed", message: "Housekeeping service at Mumbai office completed successfully.", time: "1 day ago", read: false },
  { id: 3, title: "New Invoice", message: "Invoice #INV-2025-156 is ready for download.", time: "2 days ago", read: true },
  { id: 4, title: "Team Assigned", message: "Security team assigned to your facility.", time: "3 days ago", read: true },
];

export type { RequestStatus, ServiceRequest } from "@/lib/types/requests";
