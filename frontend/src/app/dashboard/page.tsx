"use client";

import { useEffect, useState } from "react";
import { Container } from "@/components/layout/Container";
import { PageLoader } from "@/components/ui/page-loader";
import { useRequireAuth } from "@/hooks/useRequireAuth";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { DashboardStats } from "@/components/dashboard/DashboardStats";
import { MyProperties } from "@/components/dashboard/MyProperties";
import { MyInquiries } from "@/components/dashboard/MyInquiries";
import { FavoritesSection } from "@/components/dashboard/FavoritesSection";
import { ProfileSection } from "@/components/dashboard/ProfileSection";
import type { DashboardSection } from "@/components/dashboard/DashboardSidebar";
import { listMyProperties } from "@/services/propertyService";
import { listMyInquiries, listReceivedInquiries } from "@/services/inquiryService";
import { ApiError } from "@/lib/apiClient";
import type { Property } from "@/types/property";
import type { MyInquiry, ReceivedInquiry } from "@/types/inquiry";

export default function DashboardPage() {
  const { user, isLoading, accessToken } = useRequireAuth();
  const [section, setSection] = useState<DashboardSection>("properties");

  const [properties, setProperties] = useState<Property[] | null>(null);
  const [received, setReceived] = useState<ReceivedInquiry[] | null>(null);
  const [sent, setSent] = useState<MyInquiry[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!accessToken) return;
    Promise.all([
      listMyProperties(accessToken),
      listReceivedInquiries(accessToken),
      listMyInquiries(accessToken),
    ])
      .then(([propertiesRes, receivedRes, sentRes]) => {
        setProperties(propertiesRes.properties);
        setReceived(receivedRes.inquiries);
        setSent(sentRes.inquiries);
      })
      .catch((err) => setError(err instanceof ApiError ? err.message : "Failed to load dashboard"));
  }, [accessToken]);

  if (isLoading || !user) {
    return (
      <Container>
        <PageLoader fullScreen label="Verifying your session..." />
      </Container>
    );
  }

  if (error) {
    return <Container className="py-16 text-sm text-error">{error}</Container>;
  }

  if (properties === null || received === null || sent === null) {
    return (
      <Container>
        <PageLoader fullScreen label="Loading your dashboard..." />
      </Container>
    );
  }

  return (
    <Container className="py-12">
      <DashboardHeader />
      <DashboardStats
        totalProperties={properties.length}
        activeProperties={properties.filter((p) => p.status === "ACTIVE").length}
        receivedCount={received.length}
        sentCount={sent.length}
        onSelectSection={setSection}
      />
      <div className="mt-6">
        <DashboardLayout
          activeSection={section}
          onSectionChange={setSection}
          propertyCount={properties.length}
          inquiryCount={received.length + sent.length}
        >
          {section === "properties" ? (
            <MyProperties
              properties={properties}
              accessToken={accessToken!}
              onDeleted={(id) => setProperties((prev) => prev!.filter((p) => p.id !== id))}
              onUpdated={(updated) =>
                setProperties((prev) =>
                  prev!.map((p) => (p.id === updated.id ? updated : p))
                )
              }
            />
          ) : section === "favorites" ? (
            <FavoritesSection />
          ) : section === "inquiries" ? (
            <MyInquiries received={received} sent={sent} />
          ) : (
            <ProfileSection user={user} />
          )}
        </DashboardLayout>
      </div>
    </Container>
  );
}
