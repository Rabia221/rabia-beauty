import mongoose from "mongoose";
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/database/mongodb";
import { Notification } from "@/models/Notification";
import { Order } from "@/models/Order";

const allowed = ["confirmed", "processing", "packed", "shipped", "delivered", "cancelled", "refunded"];

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    await connectDB();
    const { id } = await params;
    const { status } = await request.json();
    if (!mongoose.isValidObjectId(id) || !allowed.includes(status)) {
      return NextResponse.json({ error: "Invalid order or status." }, { status: 400 });
    }
    const order = await Order.findByIdAndUpdate(
      id,
      {
        $set: {
          statusApproval: { requestedStatus: status, requestedAt: new Date(), response: "pending" },
        },
      },
      { new: true },
    );
    if (!order) return NextResponse.json({ error: "Order not found." }, { status: 404 });

    await Notification.create({
      recipientRole: "customer",
      user: order.user,
      order: order._id,
      type: "order-status-approval",
      title: `Order ${order.orderNumber} update`,
      message: `Rabia Beauty wants to change your order status to ${status}. Please confirm or cancel this request.`,
      metadata: { requestedStatus: status },
    });
    return NextResponse.json(JSON.parse(JSON.stringify(order)));
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Request failed." }, { status: 500 });
  }
}
