
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    console.log("Payment callback received:", body);

    return NextResponse.json({
      success: true,
      message: "Payment callback received",
    });
  } catch (error) {
    console.error("Payment callback error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Invalid payment callback",
      },
      {
        status: 400,
      }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    success: true,
    message: "Payment callback endpoint is active",
  });
}

