import mongoose from "mongoose";
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/database/mongodb";
import { User } from "@/models/User";
export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  await connectDB(); const { id } = await params;
  if (!mongoose.isValidObjectId(id)) return NextResponse.json({ error: "Invalid customer ID." }, { status: 400 });
  const body = await request.json();
  const user = await User.findByIdAndUpdate(id, { $set: { isBlocked: Boolean(body.isBlocked) } }, { new: true }).select("-password").lean();
  if (!user) return NextResponse.json({ error: "Customer not found." }, { status: 404 });
  return NextResponse.json(user);
}
