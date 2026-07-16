import { NextResponse } from "next/server";
import { connectDB } from "@/lib/database/mongodb";
import { Notification } from "@/models/Notification";

export async function GET(request: Request) {
  await connectDB();
  const url = new URL(request.url);
  const role = url.searchParams.get("role") || "admin";
  const items = await Notification.find({ recipientRole: role }).sort({ createdAt: -1 }).limit(50).lean();
  return NextResponse.json(items);
}
