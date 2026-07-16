import mongoose, { Schema, models } from "mongoose";

const OrderSchema = new Schema(
  {
    orderNumber: { type: String, required: true, unique: true, index: true },
    user: { type: Schema.Types.ObjectId, ref: "User", index: true },
    customer: { name: String, email: String, phone: String },
    items: [
      {
        product: { type: Schema.Types.ObjectId, ref: "Product" },
        name: String,
        image: String,
        sku: String,
        variant: String,
        quantity: Number,
        unitPrice: Number,
        total: Number,
      },
    ],
    shippingAddress: { address: String, city: String, postalCode: String },
    subtotal: Number,
    shipping: Number,
    discount: Number,
    total: Number,
    paymentMethod: { type: String, enum: ["stripe", "cod"] },
    paymentStatus: { type: String, enum: ["pending", "paid", "failed", "refunded"], default: "pending" },
    status: {
      type: String,
      enum: ["pending", "confirmed", "processing", "packed", "shipped", "delivered", "cancelled", "refunded"],
      default: "pending",
      index: true,
    },
    trackingNumber: String,
    statusApproval: {
      requestedStatus: String,
      requestedAt: Date,
      response: { type: String, enum: ["pending", "confirmed", "cancelled"], default: "pending" },
      respondedAt: Date,
    },
    statusHistory: [
      {
        status: String,
        note: String,
        changedBy: String,
        createdAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true },
);

export const Order = models.Order || mongoose.model("Order", OrderSchema);
