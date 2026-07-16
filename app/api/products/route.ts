import { NextResponse } from "next/server";
import { connectDB } from "@/lib/database/mongodb";
import { Product } from "@/models/Product";

export async function GET() {
  try {
    await connectDB();
    const products = await Product.find().sort({ createdAt: -1 }).lean();
    return NextResponse.json(JSON.parse(JSON.stringify(products)), { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Products could not be loaded.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    await connectDB();
    const body = await request.json();
    const product = await Product.create(body);
    return NextResponse.json(JSON.parse(JSON.stringify(product)), { status: 201, headers: { "Cache-Control": "no-store" } });
  } catch (error: unknown) {
    const mongoError = error as { code?: number; keyPattern?: Record<string, number>; message?: string };
    if (mongoError.code === 11000) {
      const field = Object.keys(mongoError.keyPattern ?? {})[0] ?? "slug or SKU";
      return NextResponse.json(
        { error: `A product with this ${field} already exists.` },
        { status: 409 },
      );
    }
    return NextResponse.json(
      { error: mongoError.message || "Product could not be created." },
      { status: 400 },
    );
  }
}
