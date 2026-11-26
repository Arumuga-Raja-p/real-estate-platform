"use client";

import { useState, type FormEvent } from "react";
import { Search } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { buildSearchQuery } from "@/lib/searchParams";

export function PropertySearchBar() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [value, setValue] = useState(searchParams.get("search") ?? "");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const query = buildSearchQuery(searchParams, { search: value.trim() || undefined });
    router.push(`${pathname}?${query}`);
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <Input
        aria-label="Search by title, city, or locality"
        placeholder="Search by title, city, or locality..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <Button type="submit">
        <Search size={16} /> Search
      </Button>
    </form>
  );
}
