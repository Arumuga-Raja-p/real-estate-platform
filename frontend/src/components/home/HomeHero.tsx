"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

export function HomeHero() {
  const router = useRouter();
  const [value, setValue] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const query = value.trim() ? `?search=${encodeURIComponent(value.trim())}` : "";
    router.push(`/properties${query}`);
  };

  return (
    <div className="flex flex-col gap-4 py-10 text-center sm:py-16">
      <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
        Find your next home
      </h1>
      <p className="mx-auto max-w-xl text-lg text-foreground-muted">
        Browse apartments, villas, and independent houses for sale across the city.
      </p>
      <form onSubmit={handleSubmit} className="mx-auto flex w-full max-w-md gap-2">
        <Input
          aria-label="Search by title, city, or locality"
          placeholder="Search by city or locality..."
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <Button type="submit">
          <Search size={16} /> Search
        </Button>
      </form>
    </div>
  );
}
