export type UserRole = "worker" | "employer" | "admin";

export interface User {
  id: string;
  email: string;
  password: string;
  role: UserRole;
  createdAt: string;
}

export interface Certification {
  id: string;
  name: string;
  code: string;
  sector: string;
  level: string;
  issuedDate: string;
  expiryDate: string;
  verified: boolean;
  workerId: string;
}

export interface Skill {
  id: string;
  name: string;
  category: string;
}

export interface WorkerSkill {
  skillId: string;
  proficiency: "beginner" | "intermediate" | "advanced" | "expert";
}

export interface Worker {
  id: string;
  userId: string;
  firstName: string;
  lastName: string;
  photo: string;
  phone: string;
  address: string;
  barangay: string;
  birthdate: string;
  gender: string;
  bio: string;
  certifications: Certification[];
  skills: WorkerSkill[];
  experience: number;
  experienceDetails: string;
  preferredJob: string;
  preferredSalaryMin: number;
  preferredSalaryMax: number;
  preferredLocation: string;
  employmentType: string;
  availability: string;
  isVerified: boolean;
  isActive: boolean;
  joinedAt: string;
}

export interface Employer {
  id: string;
  userId: string;
  companyName: string;
  logo: string;
  industry: string;
  description: string;
  address: string;
  barangay: string;
  phone: string;
  email: string;
  website: string;
  contactPerson: string;
  contactPosition: string;
  isVerified: boolean;
  isActive: boolean;
  joinedAt: string;
}

export interface JobSkill {
  skillId: string;
  required: boolean;
}

export interface JobCertification {
  certificationCode: string;
  required: boolean;
}

export interface Job {
  id: string;
  employerId: string;
  title: string;
  description: string;
  requirements: string;
  skills: JobSkill[];
  certifications: JobCertification[];
  minExperience: number;
  salaryMin: number;
  salaryMax: number;
  location: string;
  barangay: string;
  employmentType: string;
  vacancies: number;
  deadline: string;
  status: "active" | "closed" | "draft";
  createdAt: string;
}

export interface Preference {
  id: string;
  workerId?: string;
  employerId?: string;
  jobId?: string;
  rankedIds: string[];
  type: "worker" | "employer";
  createdAt: string;
}

export type MatchStatus = "pending" | "matched" | "accepted" | "declined" | "completed";

export interface Match {
  id: string;
  workerId: string;
  jobId: string;
  employerId: string;
  matchScore: number;
  status: MatchStatus;
  reasons: string[];
  matchedAt: string;
  updatedAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: "match" | "application" | "verification" | "system" | "alert";
  read: boolean;
  createdAt: string;
  link?: string;
}
