import CustomerManager from "@/components/admin/CustomerManager";
import { connectDB } from "@/lib/database/mongodb";
import { Order } from "@/models/Order";
import { User } from "@/models/User";

export default async function CustomersPage() {
  let customers: any[] = [];
  try {
    await connectDB();
    const users = await User.find({ role: "customer" }).select("-password").sort({ createdAt: -1 }).lean();
    const stats = await Order.aggregate([
      { $match: { user: { $ne: null } } },
      { $group: { _id: "$user", orders: { $sum: 1 }, spent: { $sum: "$total" } } },
    ]);
    const map = new Map(stats.map((item) => [String(item._id), item]));
    customers = users.map((user: any) => ({ ...user, orders: map.get(String(user._id))?.orders || 0, spent: map.get(String(user._id))?.spent || 0 }));
    customers = JSON.parse(JSON.stringify(customers));
  } catch {}
  return <><div className="admin-page-heading"><div><p className="admin-kicker">CRM</p><h1>Customers</h1><p>Manage registered shoppers, customer value and account access.</p></div><div className="admin-heading-stat"><b>{customers.length}</b><span>Registered customers</span></div></div><CustomerManager initial={customers}/></>;
}
