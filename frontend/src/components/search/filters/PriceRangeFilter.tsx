import { Input } from "@/components/ui/legacy/Input";

export function PriceRangeFilter({
  minPrice,
  maxPrice,
  onChangeMin,
  onChangeMax,
}: {
  minPrice?: number;
  maxPrice?: number;
  onChangeMin: (value?: number) => void;
  onChangeMax: (value?: number) => void;
}) {
  return (
    <div className="flex items-center gap-2">
      <Input
        aria-label="Minimum price"
        type="number"
        min={0}
        placeholder="Min price"
        value={minPrice ?? ""}
        onChange={(e) => onChangeMin(e.target.value ? Number(e.target.value) : undefined)}
      />
      <span className="text-foreground-muted">-</span>
      <Input
        aria-label="Maximum price"
        type="number"
        min={0}
        placeholder="Max price"
        value={maxPrice ?? ""}
        onChange={(e) => onChangeMax(e.target.value ? Number(e.target.value) : undefined)}
      />
    </div>
  );
}
