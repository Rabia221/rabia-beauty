import { NextResponse } from "next/server";
import { connectDB } from "@/lib/database/mongodb";
import { Brand } from "@/models/Brand";

export async function GET() {
  try {
    await connectDB();
    const brands = await Brand.find().sort({ order: 1, name: 1 }).lean();
    return NextResponse.json(JSON.parse(JSON.stringify(brands)), { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Brands could not be loaded.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    await connectDB();
    const body = await request.json();
    const brand = await Brand.create(body);
    return NextResponse.json(JSON.parse(JSON.stringify(brand)), { status: 201, headers: { "Cache-Control": "no-store" } });
  } catch (error: unknown) {
    const mongoError = error as { code?: number; keyPattern?: Record<string, number>; message?: string };
    if (mongoError.code === 11000) {
      const field = Object.keys(mongoError.keyPattern ?? {})[0] ?? "name or slug";
      return NextResponse.json(
        { error: `A brand with this ${field} already exists.` },
        { status: 409 },
      );
    }
    return NextResponse.json(
      { error: mongoError.message || "Brand could not be created." },
      { status: 400 },
    );
  }
}
