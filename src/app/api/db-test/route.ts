import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    // Test koneksi dengan melakukan query sederhana
    const userCount = await prisma.user.count();
    
    return NextResponse.json({
      success: true,
      message: "Koneksi database berhasil!",
      data: {
        userCount,
        database: "postgresql",
        status: "connected"
      }
    });
  } catch (error) {
    console.error("Database connection error:", error);
    return NextResponse.json({
      success: false,
      message: "Gagal terhubung ke database",
      error: error instanceof Error ? error.message : "Unknown error",
      status: "disconnected"
    }, { status: 500 });
  }
  // Tidak perlu disconnect di finally karena Prisma connection pool dikelola oleh library
}