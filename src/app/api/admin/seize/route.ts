import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import { getUserById, updateUser } from "@/lib/db";

const JWT_SECRET = process.env.JWT_SECRET || "super_secret_dialabshm_jwt_key_123456";

// Auth helper
async function isAdmin() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) return false;

  try {
    const decoded: any = jwt.verify(token, JWT_SECRET);
    return decoded.role === "admin";
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  try {
    if (!(await isAdmin())) {
      return NextResponse.json(
        { error: "Forbidden. Admin access required." },
        { status: 403 }
      );
    }

    const body = await request.json();
    const { userId } = body;

    if (!userId) {
      return NextResponse.json(
        { error: "Missing required parameter: userId" },
        { status: 400 }
      );
    }

    const user = (await getUserById(userId));
    if (!user) {
      return NextResponse.json(
        { error: "User not found." },
        { status: 404 }
      );
    }

    if (!user.subscription) {
      return NextResponse.json(
        { error: "User does not have an active package subscription." },
        { status: 400 }
      );
    }

    // Toggle subscription status
    const currentStatus = user.subscription.status;
    const newStatus = currentStatus === "active" ? "seized" : "active";

    const updatedUser = (await updateUser(userId, {
      subscription: {
        ...user.subscription,
        status: newStatus,
        updatedAt: new Date().toISOString(),
      },
    }));

    const { password: _, ...userWithoutPassword } = updatedUser;

    return NextResponse.json({
      message: `Subscription package is now ${newStatus === "seized" ? "seized (suspended)" : "restored (active)"}!`,
      user: userWithoutPassword,
    });
  } catch (error) {
    console.error("Admin seize subscription error:", error);
    return NextResponse.json(
      { error: "Failed to toggle subscription seize state." },
      { status: 500 }
    );
  }
}
