"use client";
import { Search, UserRound, ShoppingBag, Ban, CheckCircle2 } from "lucide-react";
import { useMemo, useState } from "react";
import Pagination from "./Pagination";

type Customer = { _id: string; name: string; email: string; role: string; isBlocked?: boolean; createdAt?: string; orders?: number; spent?: number };
export default function CustomerManager({ initial }: { initial: Customer[] }) {
  const [items, setItems] = useState(initial);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const size = 8;
  const filtered = useMemo(() => items.filter((item) => `${item.name} ${item.email}`.toLowerCase().includes(query.toLowerCase())), [items, query]);
  const pages = Math.max(1, Math.ceil(filtered.length / size));
  const visible = filtered.slice((page - 1) * size, page * size);
  async function toggle(customer: Customer) {
    const response = await fetch(`/api/customers/${customer._id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ isBlocked: !customer.isBlocked }) });
    if (!response.ok) return alert("Customer could not be updated.");
    const updated = await response.json();
    setItems((current) => current.map((item) => item._id === updated._id ? { ...item, ...updated } : item));
  }
  return <div className="admin-panel-card overflow-hidden">
    <div className="flex flex-col gap-4 border-b p-5 md:flex-row md:items-center md:justify-between">
      <div><h2 className="admin-card-title">Customer directory</h2><p className="admin-muted">Registered customers, order totals and access control.</p></div>
      <div className="relative w-full md:w-80"><Search size={17} className="absolute left-3 top-3.5 text-black/35"/><input className="input pl-10" placeholder="Search customer" value={query} onChange={(event) => { setQuery(event.target.value); setPage(1); }}/></div>
    </div>
    <div className="overflow-x-auto"><table className="admin-table min-w-[780px]"><thead><tr><th>Customer</th><th>Role</th><th>Orders</th><th>Total spent</th><th>Status</th><th className="text-right">Action</th></tr></thead><tbody>{visible.map((customer) => <tr key={customer._id}><td><div className="flex items-center gap-3"><span className="admin-avatar"><UserRound size={18}/></span><div><b>{customer.name}</b><p>{customer.email}</p></div></div></td><td className="capitalize">{customer.role}</td><td><span className="inline-flex items-center gap-1"><ShoppingBag size={15}/>{customer.orders || 0}</span></td><td>Rs. {(customer.spent || 0).toLocaleString()}</td><td><span className={`admin-badge ${customer.isBlocked ? "admin-badge-danger" : "admin-badge-success"}`}>{customer.isBlocked ? "Blocked" : "Active"}</span></td><td className="text-right"><button className="admin-icon-btn" onClick={() => toggle(customer)} title={customer.isBlocked ? "Unblock" : "Block"}>{customer.isBlocked ? <CheckCircle2 size={17}/> : <Ban size={17}/>}</button></td></tr>)}</tbody></table></div>
    {!visible.length ? <div className="p-10 text-center text-black/45">No customers found.</div> : null}
    <Pagination page={page} pages={pages} onChange={setPage}/>
  </div>;
}
