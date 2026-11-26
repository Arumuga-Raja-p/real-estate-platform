export type DashboardSection = "properties" | "inquiries";

const SECTIONS: { key: DashboardSection; label: string }[] = [
  { key: "properties", label: "My Properties" },
  { key: "inquiries", label: "Inquiries" },
];

export function DashboardSidebar({
  active,
  onChange,
}: {
  active: DashboardSection;
  onChange: (section: DashboardSection) => void;
}) {
  return (
    <nav className="flex gap-2 sm:w-48 sm:flex-col">
      {SECTIONS.map((section) => (
        <button
          key={section.key}
          type="button"
          onClick={() => onChange(section.key)}
          className={`rounded px-3 py-2 text-left text-sm font-medium transition-colors ${
            active === section.key
              ? "bg-primary/10 text-primary"
              : "text-foreground-muted hover:bg-background-subtle"
          }`}
        >
          {section.label}
        </button>
      ))}
    </nav>
  );
}
