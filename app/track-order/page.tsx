import { Suspense } from "react";
import { PageHero } from "@/components/ui";
import TrackForm from "./TrackForm";

export const metadata = { title: "Track Order" };

export default function TrackPage() {
  return (
    <>
      <PageHero title="Track Your Order" sub="Enter your order ID and mobile number to see live status." />
      <div className="container-x py-8"><Suspense fallback={null}><TrackForm /></Suspense></div>
    </>
  );
}
