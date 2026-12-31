"use client";

import dynamic from "next/dynamic";

// The generator reads the visitor's saved label from localStorage, so it
// renders in the browser only; the page around it stays server-rendered.
// The loading box is as tall as the tool, so nothing below jumps (CLS).
const NutritionLabelGenerator = dynamic(() => import("@/components/NutritionLabelGenerator"), {
  ssr: false,
  loading: () => <div className="h-[1680px] animate-pulse rounded-[2rem] border border-slate-200 bg-white lg:h-[920px]" aria-label="Loading the label generator" />,
});

export default function NutritionLabelTool() {
  return <NutritionLabelGenerator />;
}
