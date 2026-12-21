import React, { Suspense } from "react";
import AkoleHubClient from "@/components/AkoleHubClient";

export default function AkoleHubPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-sm text-slate-500">Loading Akole Hub...</div>}>
      <AkoleHubClient />
    </Suspense>
  );
}
