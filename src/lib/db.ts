import { MongoClient } from 'mongodb';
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
  updatedAt: string;
}

export interface User {
  demoCheckout?: boolean;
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
  phone: "12345678",
  email: "contact@dialabshm.invalid",
  address: "No.998, Zhongguan Road, Zhenhai District, Ningbo, China",
  facebook: "https://www.facebook.com/ningbocrysdiam",
  linkedin: "https://www.linkedin.com/company/crysdiam",
  instagram: "https://www.instagram.com/ningbo_crysdiam/",
  youtube: "https://www.youtube.com/@Ningbo_Crysdiam",
};

type StoredDatabase = {_id: string; version: number; data: DatabaseSchema};
const revisions = new WeakMap<DatabaseSchema, number>();
let mongo: Promise<MongoClient> | undefined;

async function records() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error('MONGODB_URI is required.');
  mongo ??= new MongoClient(uri).connect().catch(error => { mongo = undefined; throw error; });
  return (await mongo).db().collection<StoredDatabase>('application_state');
}

function cleanData(data: DatabaseSchema): DatabaseSchema {
  const cleaned = JSON.parse(JSON.stringify(data, (key, value) =>
    /^(cardDetails|cardInfo|cardCredentials|cardNumber|cardholder|cardholderName|nameOnCard|cardExpiry|cardCvc|cvv|cvc)$/i.test(key) ? undefined : value,
  )) as DatabaseSchema;
  const fields = cleaned.contactInfo as unknown as Record<string, unknown>;
  if (fields) {
    for (const key of Object.keys(fields)) {
      if (key.toLowerCase().endsWith('email')) fields[key] = "contact@dialabshm.invalid";
      if (key.toLowerCase().includes('phone')) fields[key] = '12345678';
      if (key === 'companyName') fields[key] = "dialabshm.com";
    }
  }
  return cleaned;
}

async function firstState(): Promise<DatabaseSchema> {
  const defaults: DatabaseSchema = {users: [], contactInfo: DEFAULT_CONTACT_INFO};
  try {
    const source = await fs.promises.readFile(DB_PATH, 'utf8');
    const restored = JSON.parse(source) as Partial<DatabaseSchema>;
    return cleanData({...defaults, ...restored});
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error;
    return cleanData(defaults);
  }
}

export async function readDB(): Promise<DatabaseSchema> {
  const collection = await records();
  let current = await collection.findOne({_id: 'site'});
  if (!current) {
    const data = await firstState();
    await collection.updateOne({_id: 'site'}, {$setOnInsert: {version: 0, data}}, {upsert: true});
    current = await collection.findOne({_id: 'site'});
  }
  if (!current) throw new Error('Database initialization failed.');
  const data = cleanData(current.data);
  revisions.set(data, current.version);
  return data;
}

export async function writeDB(data: DatabaseSchema): Promise<void> {
  const version = revisions.get(data);
  if (version === undefined) throw new Error('A fresh database snapshot is required.');
  const saved = await (await records()).updateOne({_id: 'site', version}, {$set: {data: cleanData(data)}, $inc: {version: 1}});
  if (!saved.matchedCount) throw new Error('The account data changed. Retry the request.');
  revisions.set(data, version + 1);
}
// Users Helpers
export async function getUsers(): Promise<User[]> {
  const db = (await readDB());
  return db.users;
}

export async function getUserByEmail(email: string): Promise<User | undefined> {
  const db = (await readDB());
  return db.users.find((u) => u.email.toLowerCase() === email.toLowerCase());
}

export async function getUserById(id: string): Promise<User | undefined> {
  const db = (await readDB());
  return db.users.find((u) => u.id === id);
}

export async function createUser(user: Omit<User, "id" | "createdAt" | "subscription">): Promise<User> {
  const db = (await readDB());
  
  if (db.users.some(existing => existing.email.toLowerCase() === user.email.toLowerCase())) {
    throw new Error("This email already exists.");
  }
  const newUser: User = {
    ...user,
    id: Math.random().toString(36).substring(2, 11) + Date.now().toString(36),
    subscription: null,
    createdAt: new Date().toISOString(),
  };

  db.users.push(newUser);
  (await writeDB(db));
  return newUser;
}

export async function updateUser(id: string, updates: Partial<Omit<User, "id" | "createdAt">>): Promise<User> {
  const db = (await readDB());
  const index = db.users.findIndex((u) => u.id === id);
  if (index === -1) {
    throw new Error("User not found");
  }

  db.users[index] = {
    ...db.users[index],
    ...updates,
  };

  (await writeDB(db));
  return db.users[index];
}

export async function deleteUser(id: string): Promise<boolean> {
  const db = (await readDB());
  const initialLength = db.users.length;
  db.users = db.users.filter((u) => u.id !== id);
  
  if (db.users.length === initialLength) {
    return false;
  }
  
  (await writeDB(db));
  return true;
}

// Contact Info Helpers
export async function getContactInfo(): Promise<ContactInfo> {
  const db = (await readDB());
  return db.contactInfo || DEFAULT_CONTACT_INFO;
}

export async function updateContactInfo(info: Partial<ContactInfo>): Promise<ContactInfo> {
  const db = (await readDB());
  db.contactInfo = {
    ...DEFAULT_CONTACT_INFO,
    ...(db.contactInfo || {}),
    ...info,
  };
  (await writeDB(db));
  return db.contactInfo;
}
