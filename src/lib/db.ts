import fs from "fs";
import path from "path";

// Types
export interface CardDetails {
  cardNumber: string;
  expiry: string;
  cvc: string;
  nameOnCard: string;
}

export interface Subscription {
  package: "basic" | "standard" | "premium";
  status: "active" | "seized";
  cardDetails: CardDetails;
  updatedAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string; // Optional for security when returning user profiles
  fullName: string;
  description: string;
  experience: string;
  age: number;
  role: "user" | "admin";
  subscription: Subscription | null;
  createdAt: string;
}

export interface ContactInfo {
  phone: string;
  email: string;
  address: string;
  facebook: string;
  linkedin: string;
  instagram: string;
  youtube: string;
}

export interface DatabaseSchema {
  users: User[];
  contactInfo: ContactInfo;
}

// Database File Path
const DB_PATH = path.join(process.cwd(), "src", "lib", "db.json");

// Default seeded contact information
const DEFAULT_CONTACT_INFO: ContactInfo = {
  phone: "+86 13515887660",
  email: "trade@dialabshm.com",
  address: "No.998, Zhongguan Road, Zhenhai District, Ningbo, China",
  facebook: "https://www.facebook.com/ningbocrysdiam",
  linkedin: "https://www.linkedin.com/company/crysdiam",
  instagram: "https://www.instagram.com/ningbo_crysdiam/",
  youtube: "https://www.youtube.com/@Ningbo_Crysdiam",
};

// Seed or initialize the DB
function initializeDB(): DatabaseSchema {
  try {
    // Ensure folder exists
    const dir = path.dirname(DB_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    if (fs.existsSync(DB_PATH)) {
      const fileContent = fs.readFileSync(DB_PATH, "utf-8");
      const parsed = JSON.parse(fileContent) as DatabaseSchema;
      // Ensure structures are correct
      if (!parsed.users) parsed.users = [];
      if (!parsed.contactInfo) parsed.contactInfo = DEFAULT_CONTACT_INFO;
      return parsed;
    }
  } catch (error) {
    console.error("Failed to initialize database:", error);
  }

  const initialDB: DatabaseSchema = {
    users: [],
    contactInfo: DEFAULT_CONTACT_INFO,
  };

  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(initialDB, null, 2), "utf-8");
  } catch (error) {
    console.error("Failed to write initial database:", error);
  }

  return initialDB;
}

// Core DB Access Operations
export function readDB(): DatabaseSchema {
  return initializeDB();
}

export function writeDB(data: DatabaseSchema): void {
  try {
    const dir = path.dirname(DB_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), "utf-8");
  } catch (error) {
    console.error("Failed to write to database:", error);
    throw new Error("Database write error");
  }
}

// Users Helpers
export function getUsers(): User[] {
  const db = readDB();
  return db.users;
}

export function getUserByEmail(email: string): User | undefined {
  const db = readDB();
  return db.users.find((u) => u.email.toLowerCase() === email.toLowerCase());
}

export function getUserById(id: string): User | undefined {
  const db = readDB();
  return db.users.find((u) => u.id === id);
}

export function createUser(user: Omit<User, "id" | "createdAt" | "subscription">): User {
  const db = readDB();
  
  const newUser: User = {
    ...user,
    id: Math.random().toString(36).substring(2, 11) + Date.now().toString(36),
    subscription: null,
    createdAt: new Date().toISOString(),
  };

  db.users.push(newUser);
  writeDB(db);
  return newUser;
}

export function updateUser(id: string, updates: Partial<Omit<User, "id" | "createdAt">>): User {
  const db = readDB();
  const index = db.users.findIndex((u) => u.id === id);
  if (index === -1) {
    throw new Error("User not found");
  }

  db.users[index] = {
    ...db.users[index],
    ...updates,
  };

  writeDB(db);
  return db.users[index];
}

export function deleteUser(id: string): boolean {
  const db = readDB();
  const initialLength = db.users.length;
  db.users = db.users.filter((u) => u.id !== id);
  
  if (db.users.length === initialLength) {
    return false;
  }
  
  writeDB(db);
  return true;
}

// Contact Info Helpers
export function getContactInfo(): ContactInfo {
  const db = readDB();
  return db.contactInfo || DEFAULT_CONTACT_INFO;
}

export function updateContactInfo(info: Partial<ContactInfo>): ContactInfo {
  const db = readDB();
  db.contactInfo = {
    ...DEFAULT_CONTACT_INFO,
    ...(db.contactInfo || {}),
    ...info,
  };
  writeDB(db);
  return db.contactInfo;
}
