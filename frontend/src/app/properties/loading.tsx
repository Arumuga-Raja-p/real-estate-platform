import { Container } from "@/components/layout/Container";
import { PageLoader } from "@/components/ui/page-loader";

export default function PropertiesLoading() {
  return (
    <Container>
      <PageLoader fullScreen label="Loading properties..." />
    </Container>
  );
}
