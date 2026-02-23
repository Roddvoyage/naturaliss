import { Suspense } from "react";
import StoreClient from "./StoreClient";

export default function StorePage() {
  return (
    <Suspense fallback={<div className="p-6">Loading store…</div>}>
      <StoreClient />
    </Suspense>
  );
}
