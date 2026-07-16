import mongoose from "mongoose";
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/database/mongodb";
import { Notification } from "@/models/Notification";
import { Order } from "@/models/Order";

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    await connectDB();
    const { id } = await params;
    const { response } = await request.json();
    if (!mongoose.isValidObjectId(id) || !["confirmed", "cancelled"].includes(response)) {
      return NextResponse.json({ error: "Invalid response." }, { status: 400 });
    }
    const order = await Order.findById(id);
    if (!order || !order.statusApproval?.requestedStatus) {
      return NextResponse.json({ error: "No pending status request found." }, { status: 404 });
    }
    const requestedStatus = order.statusApproval.requestedStatus;
    order.statusApproval.response = response;
    order.statusApproval.respondedAt = new Date();
    if (response === "confirmed") {
      order.status = requestedStatus;
      order.statusHistory.push({ status: requestedStatus, note: "Customer confirmed status change", changedBy: "customer" });
    }
    await order.save();

    await Notification.create({
      recipientRole: "admin",
      order: order._id,
      type: "order-status-response",
      title: `Customer ${response} order update`,
      message: `${order.customer?.name || "Customer"} ${response} the ${requestedStatus} status request for ${order.orderNumber}.`,
      metadata: { response, requestedStatus },
    });
    return NextResponse.json(JSON.parse(JSON.stringify(order)));
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Response failed." }, { status: 500 });
  }
}
