"use client";

import { useState, useTransition, type FormEvent } from "react";
import { ArrowRight, Search, X } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { MorphingInfinity } from "@/components/ui/morphing-infinity";
import { Button } from "@/components/ui/button";
import { buildSearchQuery } from "@/lib/searchParams";

export function PropertySearchBar() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [value, setValue] = useState(searchParams.get("search") ?? "");
  const [isPending, startTransition] = useTransition();

  const submitSearch = (nextValue: string) => {
    const query = buildSearchQuery(searchParams, { search: nextValue.trim() || undefined });
    startTransition(() => {
      router.push(`${pathname}?${query}`);
    });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    submitSearch(value);
  };

  const handleClear = () => {
    setValue("");
    if (searchParams.get("search")) {
      submitSearch("");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="group flex items-center gap-2 rounded-2xl border-[3px] border-white bg-card/95 p-1.5 shadow-[0_12px_32px_-16px_rgba(23,59,101,0.18)] ring-1 ring-border/80 backdrop-blur-md transition-all duration-200 focus-within:ring-2 focus-within:ring-emerald/40"
    >
      <div className="relative flex flex-1 items-center">
        <Search
          size={18}
          aria-hidden="true"
          className="pointer-events-none ml-3 shrink-0 text-foreground-muted transition-all duration-200 group-focus-within:scale-105 group-focus-within:text-emerald"
        />
        <input
          type="text"
          aria-label="Search by title, city, or locality"
          placeholder="Search by title, city, or locality..."
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="h-10 w-full bg-transparent px-3 text-sm font-medium text-foreground placeholder:text-foreground-muted/75 focus:outline-none"
        />
        {value.length > 0 && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Clear search"
            className="mr-1 flex size-7 shrink-0 items-center justify-center rounded-full text-foreground-muted transition-colors hover:bg-background-subtle hover:text-foreground"
          >
            <X size={15} />
          </button>
        )}
      </div>
      <Button
        type="submit"
        disabled={isPending}
        className="group/btn h-10 rounded-xl bg-emerald px-5 text-white shadow-sm transition-all hover:bg-emerald-hover"
      >
        {isPending ? (
          <MorphingInfinity className="size-4 text-white" strokeWidth={2.4} />
        ) : (
          <>
            <span>Search</span>
            <ArrowRight
              size={15}
              className="transition-transform duration-200 group-hover/btn:translate-x-0.5"
            />
          </>
        )}
      </Button>
    </form>
  );
}
