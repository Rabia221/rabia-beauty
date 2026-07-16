"use client";
import { BellRing, Search, Truck, Eye, CheckCircle2, Clock3 } from "lucide-react";
import { useMemo, useState } from "react";
import Pagination from "./Pagination";

type Order = { _id: string; orderNumber: string; customer?: { name?: string; email?: string }; total?: number; paymentMethod?: string; paymentStatus?: string; status: string; createdAt?: string; statusApproval?: { requestedStatus?: string; response?: string } };
const statuses = ["confirmed", "processing", "packed", "shipped", "delivered", "cancelled", "refunded"];
export default function OrderManager({ initial }: { initial: Order[] }) {
  const [items, setItems] = useState(initial); const [query, setQuery] = useState(""); const [page, setPage] = useState(1); const [busy, setBusy] = useState("");
  const size = 8;
  const filtered = useMemo(() => items.filter((item) => `${item.orderNumber} ${item.customer?.name || ""} ${item.customer?.email || ""}`.toLowerCase().includes(query.toLowerCase())), [items, query]);
  const pages = Math.max(1, Math.ceil(filtered.length / size)); const visible = filtered.slice((page - 1) * size, page * size);
  async function requestStatus(id: string, status: string) {
    setBusy(id); const response = await fetch(`/api/admin/orders/${id}/request-status`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status }) }); const data = await response.json(); setBusy("");
    if (!response.ok) return alert(data.error || "Status request failed.");
    setItems((current) => current.map((item) => item._id === id ? data : item));
  }
  return <div className="admin-panel-card overflow-hidden">
    <div className="flex flex-col gap-4 border-b p-5 lg:flex-row lg:items-center lg:justify-between"><div><h2 className="admin-card-title">Order operations</h2><p className="admin-muted">Send a status request to the customer and track their response.</p></div><div className="relative w-full lg:w-80"><Search size={17} className="absolute left-3 top-3.5 text-black/35"/><input className="input pl-10" placeholder="Search order or customer" value={query} onChange={(event) => { setQuery(event.target.value); setPage(1); }}/></div></div>
    <div className="overflow-x-auto"><table className="admin-table min-w-[1050px]"><thead><tr><th>Order</th><th>Customer</th><th>Total</th><th>Payment</th><th>Current status</th><th>Customer response</th><th>Request new status</th></tr></thead><tbody>{visible.map((order) => <tr key={order._id}><td><b>{order.orderNumber}</b><p>{order.createdAt ? new Date(order.createdAt).toLocaleDateString("en-GB") : ""}</p></td><td><b>{order.customer?.name || "Guest"}</b><p>{order.customer?.email}</p></td><td className="font-semibold">Rs. {(order.total || 0).toLocaleString()}</td><td><span className="admin-badge">{order.paymentMethod || "cod"} · {order.paymentStatus || "pending"}</span></td><td><span className="admin-badge admin-badge-success capitalize">{order.status}</span></td><td>{order.statusApproval?.requestedStatus ? <span className={`admin-badge ${order.statusApproval.response === "cancelled" ? "admin-badge-danger" : order.statusApproval.response === "confirmed" ? "admin-badge-success" : "admin-badge-warning"}`}>{order.statusApproval.requestedStatus}: {order.statusApproval.response || "pending"}</span> : <span className="text-black/35">No request</span>}</td><td><select className="input min-w-44" disabled={busy === order._id} defaultValue="" onChange={(event) => { if (event.target.value) requestStatus(order._id, event.target.value); event.target.value = ""; }}><option value="">Choose status…</option>{statuses.map((status) => <option key={status} value={status}>{status}</option>)}</select></td></tr>)}</tbody></table></div>
    {!visible.length ? <div className="p-10 text-center text-black/45">No orders found.</div> : null}<Pagination page={page} pages={pages} onChange={setPage}/>
  </div>;
}
