import type { User, Worker, Employer, Job, Match, Notification, Skill } from "../types";

export const SKILLS: Skill[] = [
  { id: "s1", name: "Electrical Wiring", category: "Electrical" },
  { id: "s2", name: "Plumbing Installation", category: "Plumbing" },
  { id: "s3", name: "Welding (SMAW)", category: "Welding" },
  { id: "s4", name: "Carpentry", category: "Construction" },
  { id: "s5", name: "Masonry", category: "Construction" },
  { id: "s6", name: "HVAC Servicing", category: "Refrigeration" },
  { id: "s7", name: "Automotive Repair", category: "Automotive" },
  { id: "s8", name: "Tile Setting", category: "Construction" },
  { id: "s9", name: "Painting", category: "Construction" },
  { id: "s10", name: "Steel Works", category: "Welding" },
  { id: "s11", name: "Electrical Installation", category: "Electrical" },
  { id: "s12", name: "Pipefitting", category: "Plumbing" },
  { id: "s13", name: "Electronics Servicing", category: "Electronics" },
  { id: "s14", name: "Refrigeration Repair", category: "Refrigeration" },
  { id: "s15", name: "Heavy Equipment Operation", category: "Machinery" },
];

export const CERT_CODES = [
  { code: "EW-II",  name: "Electrical Installation & Maintenance NC II",   sector: "Electrical" },
  { code: "EW-III", name: "Electrical Installation & Maintenance NC III",  sector: "Electrical" },
  { code: "PL-II",  name: "Plumbing NC II",                                sector: "Plumbing" },
  { code: "WD-II",  name: "Shielded Metal Arc Welding NC II",              sector: "Welding" },
  { code: "WD-III", name: "Gas Tungsten Arc Welding NC III",               sector: "Welding" },
  { code: "CP-II",  name: "Carpentry NC II",                               sector: "Construction" },
  { code: "MS-II",  name: "Masonry NC II",                                 sector: "Construction" },
  { code: "RAC-II", name: "Refrigeration & Air Conditioning Servicing NC II", sector: "Refrigeration" },
  { code: "AU-II",  name: "Automotive Servicing NC II",                    sector: "Automotive" },
  { code: "ES-II",  name: "Electronics Servicing NC II",                   sector: "Electronics" },
];

// Only the admin account exists on first launch.
// Workers and employers register themselves through the platform.
export const users: User[] = [
  { id: "adm1", email: "admin@kamaygawa.gov.ph", password: "admin123", role: "admin", createdAt: "2024-01-01" },
];

export const workers: Worker[] = [];

export const employers: Employer[] = [];

export const jobs: Job[] = [];

export const initialMatches: Match[] = [];

export const notifications: Notification[] = [];
