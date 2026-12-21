import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const email = String(body.email || "").trim().toLowerCase();
    const name = body.name ? String(body.name).trim() : null;

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const existing = await prisma.newsletterSubscriber.findUnique({
      where: { email }
    });

    if (existing) {
      return NextResponse.json({
        alreadySubscribed: true,
        message: "You are already subscribed to Aapla Akole Newsletter!"
      });
    }

    await prisma.newsletterSubscriber.create({
      data: { email, name }
    });

    return NextResponse.json(
      {
        alreadySubscribed: false,
        message: "Subscribed successfully to Aapla Akole Newsletter!"
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Newsletter subscribe error:", err);
    return NextResponse.json(
      { error: "Failed to subscribe. Please try again." },
      { status: 500 }
    );
  }
}
