import mongoose from "mongoose";
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/database/mongodb";
import { Category } from "@/models/Category";

const editableFields = ["name", "slug", "description", "image", "active", "order"] as const;

function sanitizeUpdate(body: Record<string, unknown>) {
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
      return NextResponse.json({ error: "Invalid category ID." }, { status: 400 });
    }

    const body = (await request.json()) as Record<string, unknown>;
    const update = sanitizeUpdate(body);

    if (Object.keys(update).length === 0) {
      return NextResponse.json(
        { error: "No valid category fields were provided." },
        { status: 400 },
      );
    }

    const category = await Category.findByIdAndUpdate(
      id,
      { $set: update },
      { new: true, runValidators: true },
    ).lean();

    if (!category) {
      return NextResponse.json({ error: "Category not found." }, { status: 404 });
    }

    return NextResponse.json(JSON.parse(JSON.stringify(category)), {
      headers: { "Cache-Control": "no-store" },
    });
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
      { error: mongoError.message || "Category could not be updated." },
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
      return NextResponse.json({ error: "Invalid category ID." }, { status: 400 });
    }

    const category = await Category.findByIdAndDelete(id);
    if (!category) {
      return NextResponse.json({ error: "Category not found." }, { status: 404 });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Category could not be deleted.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
