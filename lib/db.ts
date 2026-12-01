import { writeFileSync, readFileSync, existsSync } from "fs";
import path from "path";
import bcrypt from "bcryptjs";

const DB_PATH = path.join(process.cwd(), "data/db.json");

async function hashPassword(password: string): Promise<string> {
  return await bcrypt.hash(password, 10);
}

async function hashAdminPassword(): Promise<string> {
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminPassword) {
    throw new Error("ADMIN_PASSWORD environment variable is required");
  }
  return await bcrypt.hash(adminPassword, 10);
}

const products: { id: string; name: string; image: string; price: number; rating: number; reviews: number; status: string; category: string; description?: string }[] = [];
const categories: { id: string; name: string }[] = [];

async function getSeedData() {
  const adminHash = await hashAdminPassword();
  const customerHash = await bcrypt.hash("customer123", 10);
  return {
    products,
    categories,
    users: [
      {
        id: "admin-1",
        email: "admin@herbbo.pk",
        password: adminHash,
        role: "admin",
      },
      {
        id: "user-1",
        email: "user@herbbo.pk",
        password: customerHash,
        role: "customer",
      },
    ],
    orders: [],
    site_settings: {
      whatsappNumber: "+92 371 1327029",
      defaultGreeting: "Hello",
      instagramUrl: "https://www.instagram.com/herbbo.commm?utm_source=qr&gwpx=MW9waGx5aHk1b3M2",
      tiktokUrl: "https://www.tiktok.com/@herbbo3242?_r=1&_t=ZS-95dgMlHRCjc",
    },
  };
}

function readDb() {
  if (!existsSync(DB_PATH)) {
    throw new Error(
      "Database not initialized. Run 'npm run db:seed' to initialize."
    );
  }
  return JSON.parse(readFileSync(DB_PATH, "utf-8"));
}

function writeDb(data: unknown) {
  writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

export { readDb, writeDb, getSeedData };
