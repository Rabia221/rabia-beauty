import mongoose, { Schema, models } from "mongoose";

const NotificationSchema = new Schema(
  {
    recipientRole: { type: String, enum: ["customer", "admin", "super-admin"], required: true, index: true },
    user: { type: Schema.Types.ObjectId, ref: "User", index: true },
    order: { type: Schema.Types.ObjectId, ref: "Order", index: true },
    type: { type: String, required: true, index: true },
    title: { type: String, required: true },
    message: { type: String, required: true },
    read: { type: Boolean, default: false, index: true },
    metadata: { type: Schema.Types.Mixed, default: {} },
  },
  { timestamps: true },
);

export const Notification = models.Notification || mongoose.model("Notification", NotificationSchema);
