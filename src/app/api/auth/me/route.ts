import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import { getUserById } from "@/lib/db";

const JWT_SECRET = process.env.JWT_SECRET || "super_secret_dialabshm_jwt_key_123456";

export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
      return NextResponse.json({ user: null });
    }

    let decoded: any;
    try {
      decoded = jwt.verify(token, JWT_SECRET);
    } catch (err) {
      // Invalid or expired token
      return NextResponse.json({ user: null });
    }

    if (decoded.role === "admin") {
      const adminEmail = (process.env.ADMIN_EMAIL || "admin@gmail.com").toLowerCase();
      const adminUser = {
        id: "admin",
        name: "Admin",
        email: adminEmail,
        fullName: "System Administrator",
        description: "Website Owner and Administrator",
        experience: "Expert",
        age: 35,
        role: "admin",
        subscription: null,
        createdAt: new Date().toISOString(),
      };
      return NextResponse.json({ user: adminUser });
    }

    // Regular user
    const user = (await getUserById(decoded.userId));
    if (!user) {
      return NextResponse.json({ user: null });
    }

    const { password: _, ...userWithoutPassword } = user;

    return NextResponse.json({ user: userWithoutPassword });
  } catch (error) {
    console.error("Session fetch error:", error);
    return NextResponse.json({ user: null });
  }
}
