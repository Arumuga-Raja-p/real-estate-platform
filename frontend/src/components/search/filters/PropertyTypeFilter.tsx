import { Select } from "@/components/ui/legacy/Select";
import { PROPERTY_TYPE_OPTIONS } from "@/constants/property";
import type { PropertyType } from "@/types/property";

export function PropertyTypeFilter({
  value,
  onChange,
}: {
  value?: PropertyType;
  onChange: (propertyType?: PropertyType) => void;
}) {
  return (
    <Select
      aria-label="Property type"
      options={PROPERTY_TYPE_OPTIONS}
      placeholder="Any type"
      value={value ?? ""}
      onChange={(e) => onChange((e.target.value as PropertyType) || undefined)}
    />
  );
}
