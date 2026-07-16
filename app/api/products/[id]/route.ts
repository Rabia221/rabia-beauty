import mongoose from "mongoose";
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/database/mongodb";
import { Product } from "@/models/Product";

const editableFields = [
  "name",
  "slug",
  "sku",
  "shortDescription",
  "description",
  "category",
  "brand",
  "images",
  "price",
  "compareAtPrice",
  "stock",
  "ingredients",
  "benefits",
  "usage",
  "tags",
  "skinTypes",
  "featured",
  "status",
  "variants",
  "seo",
] as const;

function sanitizeProductUpdate(body: Record<string, unknown>) {
  return Object.fromEntries(
    editableFields
      .filter((field) => Object.prototype.hasOwnProperty.call(body, field))
      .map((field) => [field, body[field]]),
  );
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    await connectDB();
    const { id } = await params;

    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json({ error: "Invalid product ID." }, { status: 400 });
    }

    const body = (await request.json()) as Record<string, unknown>;
    const update = sanitizeProductUpdate(body);

    if (Object.keys(update).length === 0) {
      return NextResponse.json(
        { error: "No valid product fields were provided." },
        { status: 400 },
      );
    }

    const product = await Product.findByIdAndUpdate(
      id,
      { $set: update },
      {
        new: true,
        runValidators: true,
      },
    ).lean();

    if (!product) {
      return NextResponse.json({ error: "Product not found." }, { status: 404 });
    }

    return NextResponse.json(JSON.parse(JSON.stringify(product)), {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error: unknown) {
    const mongoError = error as {
      code?: number;
      keyPattern?: Record<string, number>;
      message?: string;
    };

    if (mongoError.code === 11000) {
      const field = Object.keys(mongoError.keyPattern ?? {})[0] ?? "slug or SKU";
      return NextResponse.json(
        { error: `A product with this ${field} already exists.` },
        { status: 409 },
      );
    }

    return NextResponse.json(
      { error: mongoError.message || "Product could not be updated." },
      { status: 400 },
    );
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    await connectDB();
    const { id } = await params;

    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json({ error: "Invalid product ID." }, { status: 400 });
    }

    const product = await Product.findByIdAndDelete(id);
    if (!product) {
      return NextResponse.json({ error: "Product not found." }, { status: 404 });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Product could not be deleted.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
