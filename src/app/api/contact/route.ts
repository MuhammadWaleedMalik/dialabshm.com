import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import { getContactInfo, updateContactInfo } from "@/lib/db";

const JWT_SECRET = process.env.JWT_SECRET || "super_secret_dialabshm_jwt_key_123456";

export async function GET() {
  try {
    const contact = (await getContactInfo());
    return NextResponse.json(contact);
  } catch (error) {
    console.error("Fetch contact error:", error);
    return NextResponse.json(
      { error: "Failed to load contact information." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
      return NextResponse.json(
        { error: "Unauthorized. Admin session required." },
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

    if (decoded.role !== "admin") {
      return NextResponse.json(
        { error: "Forbidden. Admin access required." },
        { status: 403 }
      );
    }

    const body = await request.json();
    const updated = (await updateContactInfo(body));

    return NextResponse.json({
      message: "Contact information updated successfully!",
      contact: updated,
    });
  } catch (error) {
    console.error("Update contact error:", error);
    return NextResponse.json(
      { error: "Failed to update contact information." },
      { status: 500 }
    );
  }
}
