"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/Header";
import { isCategoryOrProductPath } from "@/data/productCategoryMap";

const pagesWithOwnHeader = [
  "/",
  "/products",
  "/categories",
  "/markets",
  "/design-services", // Printy Studio has its own header
];

export default function HeaderGate() {
  const pathname = usePathname();

  const pageAlreadyHasHeader = pagesWithOwnHeader.some((path) => {
    if (pathname === path) {
      return true;
    }

    return pathname.startsWith(`${path}/`);
  });

  if (pageAlreadyHasHeader || isCategoryOrProductPath(pathname)) {
    return null;
  }

  return <Header />;
}

