import { NextResponse } from "next/server";
import { connectDB } from "@/lib/database/mongodb";
import { Category } from "@/models/Category";

export async function GET() {
  try {
    await connectDB();
    const categories = await Category.find().sort({ order: 1, name: 1 }).lean();
    return NextResponse.json(JSON.parse(JSON.stringify(categories)), { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Categories could not be loaded.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    await connectDB();
    const body = await request.json();
    const category = await Category.create(body);
    return NextResponse.json(JSON.parse(JSON.stringify(category)), { status: 201, headers: { "Cache-Control": "no-store" } });
  } catch (error: unknown) {
    const mongoError = error as { code?: number; keyPattern?: Record<string, number>; message?: string };
    if (mongoError.code === 11000) {
      const field = Object.keys(mongoError.keyPattern ?? {})[0] ?? "name or slug";
      return NextResponse.json(
        { error: `A category with this ${field} already exists.` },
        { status: 409 },
      );
    }
    return NextResponse.json(
      { error: mongoError.message || "Category could not be created." },
      { status: 400 },
    );
  }
}
