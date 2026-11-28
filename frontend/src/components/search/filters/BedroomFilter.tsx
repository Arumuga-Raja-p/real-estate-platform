import { Select } from "@/components/ui/legacy/Select";

const BEDROOM_OPTIONS = [
  { value: "1", label: "1+ BHK" },
  { value: "2", label: "2+ BHK" },
  { value: "3", label: "3+ BHK" },
  { value: "4", label: "4+ BHK" },
];

export function BedroomFilter({
  value,
  onChange,
}: {
  value?: number;
  onChange: (minBedrooms?: number) => void;
}) {
  return (
    <Select
      aria-label="Minimum bedrooms"
      options={BEDROOM_OPTIONS}
      placeholder="Any BHK"
      value={value?.toString() ?? ""}
      onChange={(e) => onChange(e.target.value ? Number(e.target.value) : undefined)}
    />
  );
}
