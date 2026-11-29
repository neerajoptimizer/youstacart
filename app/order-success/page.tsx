import { Suspense } from "react";
import Link from "@/components/Link";
import { CheckCircle2 } from "lucide-react";
import OrderId from "./OrderId";

export const metadata = { title: "Order Placed", robots: { index: false } };

export default function OrderSuccess() {
  return (
    <div className="container-x py-16">
      <div className="card mx-auto max-w-lg p-8 text-center">
        <CheckCircle2 size={72} className="mx-auto text-brand" />
        <h1 className="mt-4 text-2xl font-bold text-ink">Order placed successfully!</h1>
        <p className="mt-2 text-slate-500">Thank you for shopping with YouStaCart. A confirmation has been sent to your phone.</p>
        <Suspense fallback={null}><OrderId /></Suspense>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link href="/track-order" className="btn btn-dark">Track Order</Link>
          <Link href="/" className="btn btn-primary">Continue Shopping</Link>
        </div>
      </div>
    </div>
  );
}
