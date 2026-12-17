import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { getUserByEmail, createUser } from "@/lib/db";

const JWT_SECRET = process.env.JWT_SECRET || "super_secret_dialabshm_jwt_key_123456";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, password, fullName, description, experience, age } = body;

    // Simple validation
    if (!name || !email || !password || !fullName || !description || !experience || age === undefined) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: "Password must be at least 6 characters long" },
        { status: 400 }
      );
    }

    const emailLower = email.trim().toLowerCase();

    // Check if registering with admin email
    const adminEmail = (process.env.ADMIN_EMAIL || "admin@gmail.com").toLowerCase();
    if (emailLower === adminEmail) {
      return NextResponse.json(
        { error: "This email is reserved for system administrator" },
        { status: 400 }
      );
    }

    // Check if user already exists
    const existingUser = (await getUserByEmail(emailLower));
    if (existingUser) {
      return NextResponse.json(
        { error: "A user with this email already exists" },
        { status: 400 }
      );
    }

    // Hash the password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create the user
    const newUser = (await createUser({
      name: name.trim(),
      email: emailLower,
      password: hashedPassword,
      fullName: fullName.trim(),
      description: description.trim(),
      experience: experience.trim(),
      age: Number(age),
      role: "user",
    }));

    // Create JWT token
    const token = jwt.sign(
      { userId: newUser.id, email: newUser.email, role: newUser.role },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    // Set HTTP-Only Cookie
    const cookieStore = await cookies();
    cookieStore.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 7, // 1 week
      path: "/",
      sameSite: "lax",
    });

    // Return user without password
    const { password: _, ...userWithoutPassword } = newUser;

    return NextResponse.json(
      { message: "Registration successful", user: userWithoutPassword },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Signup error:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred during signup" },
      { status: 500 }
    );
  }
}
