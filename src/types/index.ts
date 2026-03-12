// Hospital types
export interface Hospital {
  id: string;
  name: string;
  nameZh: string;
  city: string;
  cityZh: string;
  address: string;
  addressZh: string;
  phone: string;
  email: string;
  website: string;
  description: string;
  descriptionZh: string;
  image: string;
  specialties: string[];
  specialtiesZh: string[];
  rating: number;
  internationalDepartment: boolean;
  accreditations: string[];
  facilities: string[];
  facilitiesZh: string[];
}

// Doctor types
export interface Doctor {
  id: string;
  name: string;
  nameZh: string;
  title: string;
  titleZh: string;
  hospitalId: string;
  hospitalName: string;
  department: string;
  departmentZh: string;
  specialties: string[];
  specialtiesZh: string[];
  education: string;
  educationZh: string;
  experience: number;
  languages: string[];
  image: string;
  bio: string;
  bioZh: string;
  consultationFee: number;
  available: boolean;
}

// Specialty types
export interface Specialty {
  id: string;
  name: string;
  nameZh: string;
  icon: string;
}

// City types
export interface City {
  id: string;
  name: string;
  nameZh: string;
  country: string;
  hospitals: number;
}

// Appointment types
export interface AppointmentInquiry {
  id: string;
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  patientCountry: string;
  preferredDate: string;
  department: string;
  specialty: string;
  hospitalId?: string;
  doctorId?: string;
  message: string;
  status: 'pending' | 'contacted' | 'confirmed' | 'cancelled';
  createdAt: string;
}

// Contact form types
export interface ContactForm {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: 'pending' | 'responded' | 'closed';
  createdAt: string;
}

// Medical guide types
export interface MedicalGuide {
  id: string;
  title: string;
  titleZh: string;
  slug: string;
  excerpt: string;
  excerptZh: string;
  content: string;
  contentZh: string;
  category: string;
  categoryZh: string;
  image: string;
  readTime: number;
  publishedAt: string;
}

// Cost estimation types
export interface ProcedureCost {
  id: string;
  procedure: string;
  procedureZh: string;
  description: string;
  descriptionZh: string;
  minCostCNY: number;
  maxCostCNY: number;
  minCostUSD: number;
  maxCostUSD: number;
  duration: string;
  durationZh: string;
  category: string;
}

// Process step types
export interface ProcessStep {
  id: number;
  title: string;
  titleZh: string;
  description: string;
  descriptionZh: string;
  icon: string;
  details: string[];
  detailsZh: string[];
}
