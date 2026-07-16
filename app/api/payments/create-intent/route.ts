import { NextResponse } from "next/server";
import Stripe from "stripe";
import { z } from "zod";
import { connectDB } from "@/lib/database/mongodb";
import { Product } from "@/models/Product";
const schema = z.object({ items: z.array(z.object({ productId: z.string(), quantity: z.number().int().min(1) })).min(1) });
export async function POST(req: Request) { try { if (!process.env.STRIPE_SECRET_KEY) return NextResponse.json({ error: "Stripe is not configured" }, { status: 503 }); const { items } = schema.parse(await req.json()); await connectDB(); let amount = 0; for (const item of items) { const product = await Product.findById(item.productId).lean<any>(); if (!product || product.stock < item.quantity) return NextResponse.json({ error: "A cart item is unavailable" }, { status: 409 }); amount += product.price * item.quantity; } if (amount < 5000) amount += 250; const stripe = new Stripe(process.env.STRIPE_SECRET_KEY); const paymentIntent = await stripe.paymentIntents.create({ amount: Math.round(amount * 100), currency: "pkr", automatic_payment_methods: { enabled: true }, metadata: { brand: "Rabia Beauty" } }); return NextResponse.json({ clientSecret: paymentIntent.client_secret }); } catch (error: any) { return NextResponse.json({ error: error?.issues?.[0]?.message || error.message || "Payment initialization failed" }, { status: 400 }); } }
