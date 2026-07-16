"use client";
import { useState } from "react";
export default function OrderResponse({ orderId }: { orderId: string }) {
  const [busy, setBusy] = useState(false); const [done, setDone] = useState("");
  async function respond(response: "confirmed" | "cancelled") { setBusy(true); const request = await fetch(`/api/account/orders/${orderId}/respond`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ response }) }); const data = await request.json(); setBusy(false); if (!request.ok) return alert(data.error || "Response failed"); setDone(response); }
  if (done) return <span className={`admin-badge ${done === "confirmed" ? "admin-badge-success" : "admin-badge-danger"}`}>You {done} this request.</span>;
  return <div className="flex flex-wrap gap-2"><button disabled={busy} onClick={() => respond("confirmed")} className="btn btn-primary !px-4 !py-2">Confirm</button><button disabled={busy} onClick={() => respond("cancelled")} className="btn !border !border-black/10 !px-4 !py-2">Cancel</button></div>;
}
