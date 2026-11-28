"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { buildSearchQuery } from "@/lib/searchParams";

export function Pagination({
  page,
  pageSize,
  total,
}: {
  page: number;
  pageSize: number;
  total: number;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  if (totalPages <= 1) return null;

  const goToPage = (nextPage: number) => {
    // "page" is a navigation param, not a filter - it's intentionally
    // excluded from buildSearchQuery's "reset page on filter change" rule
    // by being the key we're setting.
    const query = buildSearchQuery(searchParams, { page: nextPage });
    router.push(`${pathname}?${query}`);
  };

  return (
    <nav aria-label="Pagination" className="flex items-center justify-center gap-3 pt-4">
      <Button
        type="button"
        variant="outline"
        size="sm"
        disabled={page <= 1}
        onClick={() => goToPage(page - 1)}
      >
        <ChevronLeft size={16} /> Prev
      </Button>
      <span className="text-sm text-foreground-muted">
        Page {page} of {totalPages}
      </span>
      <Button
        type="button"
        variant="outline"
        size="sm"
        disabled={page >= totalPages}
        onClick={() => goToPage(page + 1)}
      >
        Next <ChevronRight size={16} />
      </Button>
    </nav>
  );
}
