"use client";

import dynamic from "next/dynamic";
import type { MapPlaceItem } from "./AkoleMap";

const AkoleMap = dynamic(() => import("./AkoleMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[420px] w-full items-center justify-center rounded-2xl border border-emerald-900/10 bg-emerald-50/50 text-sm font-semibold text-[#14532D]">
      Loading Sahyadri Map...
    </div>
  )
});

export type { MapPlaceItem };
export default AkoleMap;
