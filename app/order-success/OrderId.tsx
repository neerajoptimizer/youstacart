"use client";
import { useSearchParams } from "next/navigation";

export default function OrderId() {
  const id = useSearchParams().get("id");
  return id ? <p className="mt-4 rounded-lg bg-brand-50 py-2 font-mono font-semibold text-ink">Order ID: {id.slice(0, 20)}</p> : null;
}
