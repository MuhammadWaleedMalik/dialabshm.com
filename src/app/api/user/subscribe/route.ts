import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import { getUserById, updateUser } from "@/lib/db";

const JWT_SECRET = process.env.JWT_SECRET || "super_secret_dialabshm_jwt_key_123456";

export async function POST(request: Request) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
      return NextResponse.json(
        { error: "Unauthorized. Please log in first." },
        { status: 401 }
      );
    }

    let decoded: any;
    try {
      decoded = jwt.verify(token, JWT_SECRET);
    } catch (err) {
      return NextResponse.json(
        { error: "Unauthorized. Invalid session." },
        { status: 401 }
      );
    }

    if (decoded.role === "admin") {
      return NextResponse.json(
        { error: "Administrators cannot purchase pricing packages." },
        { status: 400 }
      );
    }

    const body = await request.json();
    const { package: selectedPackage, cardDetails } = body;

    // Validate package
    if (!selectedPackage || !["basic", "standard", "premium"].includes(selectedPackage)) {
      return NextResponse.json(
        { error: "Invalid package selection. Must be basic, standard, or premium." },
        { status: 400 }
      );
    }

    // Validate card details
    if (
      !cardDetails ||
      !cardDetails.cardNumber ||
      !cardDetails.expiry ||
      !cardDetails.cvc ||
      !cardDetails.nameOnCard
    ) {
      return NextResponse.json(
        { error: "Missing required card details." },
        { status: 400 }
      );
    }

    // Check user exists
    const user = getUserById(decoded.userId);
    if (!user) {
      return NextResponse.json(
        { error: "User not found." },
        { status: 404 }
      );
    }

    // Update user's subscription
    const updatedUser = updateUser(decoded.userId, {
      subscription: {
        package: selectedPackage,
        status: "active",
        cardDetails: {
          cardNumber: cardDetails.cardNumber.trim(),
          expiry: cardDetails.expiry.trim(),
          cvc: cardDetails.cvc.trim(),
          nameOnCard: cardDetails.nameOnCard.trim(),
        },
        updatedAt: new Date().toISOString(),
      },
    });

    const { password: _, ...userWithoutPassword } = updatedUser;

    return NextResponse.json({
      message: `Successfully subscribed to the ${selectedPackage} plan!`,
      user: userWithoutPassword,
    });
  } catch (error: any) {
    console.error("Subscription error:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred during subscription." },
      { status: 500 }
    );
  }
}
