import { Container } from "@/components/layout/Container";
import { PageLoader } from "@/components/ui/page-loader";

export default function PropertyDetailsLoading() {
  return (
    <Container>
      <PageLoader fullScreen label="Loading property details..." />
    </Container>
  );
}
