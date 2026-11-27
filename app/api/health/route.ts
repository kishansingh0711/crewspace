
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await prisma.$queryRaw`SELECT 1`;

    return NextResponse.json(
      {
        success: true,
        application: "CREWSPACE",
        database: "connected",
        message: "Database connection is working.",
        timestamp: new Date().toISOString(),
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("CREWSPACE database health check failed:", error);

    return NextResponse.json(
      {
        success: false,
        application: "CREWSPACE",
        database: "disconnected",
        message: "Could not connect to the database.",
      },
      { status: 503 }
    );
  }
}
