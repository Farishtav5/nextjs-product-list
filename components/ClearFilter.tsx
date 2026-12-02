"use client";

import { useRouter, usePathname } from "next/navigation";

export default function ClearFilters() {
  const router = useRouter();
  const pathname = usePathname();

  const handleClearFilters = () => {
    router.push(pathname);
  };

  return (
    <button onClick={handleClearFilters}>
      Clear Filters
    </button>
  );
}