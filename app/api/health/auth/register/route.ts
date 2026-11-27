
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { hashPassword } from "@/lib/auth";
import { generateOtp, hashOtp, sendEmailOtp } from "@/lib/otp";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const name =
      typeof body.name === "string" ? body.name.trim() : "";

    const email =
      typeof body.email === "string"
        ? body.email.trim().toLowerCase()
        : "";

    const phone =
      typeof body.phone === "string" ? body.phone.trim() : "";

    const password =
      typeof body.password === "string" ? body.password : "";

    if (!name || name.length < 2 || name.length > 80) {
      return NextResponse.json(
        { success: false, message: "Enter a valid full name." },
        { status: 400 }
      );
    }

    if ((!email && !phone) || (email && phone)) {
      return NextResponse.json(
        {
          success: false,
          message: "Provide either an email address or a phone number.",
        },
        { status: 400 }
      );
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { success: false, message: "Enter a valid email address." },
        { status: 400 }
      );
    }

    if (phone && !/^\+?[1-9]\d{7,14}$/.test(phone)) {
      return NextResponse.json(
        {
          success: false,
          message: "Enter a valid phone number with country code.",
        },
        { status: 400 }
      );
    }

    if (password.length < 8 || password.length > 128) {
      return NextResponse.json(
        {
          success: false,
          message: "Password must be between 8 and 128 characters.",
        },
        { status: 400 }
      );
    }

    // SMS delivery is not enabled in this batch.
    if (phone) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Phone OTP delivery is not configured yet. Use email signup for now.",
        },
        { status: 501 }
      );
    }

    const existingUser = await prisma.user.findUnique({
      where: { email },
      select: { id: true },
    });

    if (existingUser) {
      return NextResponse.json(
        {
          success: false,
          message: "An account with this email already exists.",
        },
        { status: 409 }
      );
    }

    const passwordHash = await hashPassword(password);
    const code = generateOtp();
    const codeHash = hashOtp(code);
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        passwordHash,
        otps: {
          create: {
            identifier: email,
            codeHash,
            purpose: "SIGNUP",
            expiresAt,
          },
        },
      },
      select: {
        id: true,
        email: true,
        name: true,
      },
    });

    try {
      await sendEmailOtp(email, code);
    } catch (deliveryError) {
      await prisma.user.delete({
        where: { id: user.id },
      });

      throw deliveryError;
    }

    return NextResponse.json(
      {
        success: true,
        message: "Verification code sent to your email.",
        userId: user.id,
        email: user.email,
        expiresInSeconds: 600,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("CREWSPACE registration error:", error);

    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "Registration could not be completed.",
      },
      { status: 500 }
    );
  }
}
