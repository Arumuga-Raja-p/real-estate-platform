"use client";

import { useState, type ReactNode } from "react";
import { InquiryCard } from "@/components/dashboard/InquiryCard";
import { EmptyDashboardState } from "@/components/dashboard/EmptyDashboardState";
import type { MyInquiry, ReceivedInquiry } from "@/types/inquiry";

type Tab = "received" | "sent";

export function MyInquiries({
  received,
  sent,
}: {
  received: ReceivedInquiry[];
  sent: MyInquiry[];
}) {
  const [tab, setTab] = useState<Tab>("received");
  const active = tab === "received" ? received : sent;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex gap-2 border-b border-border">
        <TabButton active={tab === "received"} onClick={() => setTab("received")}>
          Received ({received.length})
        </TabButton>
        <TabButton active={tab === "sent"} onClick={() => setTab("sent")}>
          Sent ({sent.length})
        </TabButton>
      </div>

      {active.length === 0 ? (
        <EmptyDashboardState
          title={tab === "received" ? "No inquiries received yet" : "You haven't sent any inquiries"}
          description={
            tab === "received"
              ? "Inquiries from buyers interested in your listings will show up here."
              : "Browse properties and contact an owner to get started."
          }
          actionHref={tab === "sent" ? "/properties" : undefined}
          actionLabel={tab === "sent" ? "Browse properties" : undefined}
        />
      ) : (
        <div className="flex flex-col gap-3">
          {tab === "received"
            ? received.map((inquiry) => (
                <InquiryCard
                  key={inquiry.id}
                  propertyId={inquiry.property.id}
                  propertyTitle={inquiry.property.title}
                  message={inquiry.message}
                  createdAt={inquiry.createdAt}
                  personLabel={`From: ${inquiry.sender.name}`}
                />
              ))
            : sent.map((inquiry) => (
                <InquiryCard
                  key={inquiry.id}
                  propertyId={inquiry.property.id}
                  propertyTitle={inquiry.property.title}
                  message={inquiry.message}
                  createdAt={inquiry.createdAt}
                />
              ))}
        </div>
      )}
    </div>
  );
}

function TabButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`-mb-px border-b-2 px-3 py-2 text-sm font-medium transition-colors ${
        active
          ? "border-emerald text-emerald"
          : "border-transparent text-foreground-muted hover:text-foreground"
      }`}
    >
      {children}
    </button>
  );
}
