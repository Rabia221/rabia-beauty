import OrderManager from "@/components/admin/OrderManager";
import { connectDB } from "@/lib/database/mongodb";
import { Order } from "@/models/Order";
export default async function OrdersPage() {
  let orders: any[] = [];
  try { await connectDB(); orders = JSON.parse(JSON.stringify(await Order.find().sort({ createdAt: -1 }).limit(500).lean())); } catch {}
  const pending = orders.filter((order) => order.status === "pending").length;
  return <><div className="admin-page-heading"><div><p className="admin-kicker">Sales operations</p><h1>Orders</h1><p>Review payments, request status changes and receive customer responses.</p></div><div className="admin-heading-stat"><b>{pending}</b><span>Pending orders</span></div></div><OrderManager initial={orders}/></>;
}
