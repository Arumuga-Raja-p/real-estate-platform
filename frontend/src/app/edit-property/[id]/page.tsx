import { Suspense } from "react";
import { Container } from "@/components/layout/Container";
import { EditPropertyClient } from "./EditPropertyClient";

export default function EditPropertyPage() {
  return (
    <Suspense
      fallback={<Container className="py-16 text-sm text-foreground-muted">Loading...</Container>}
    >
      <EditPropertyClient />
    </Suspense>
  );
}
