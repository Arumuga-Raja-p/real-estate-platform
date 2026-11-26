import { apiFetch } from "@/lib/apiClient";
import type { Inquiry, MyInquiry, ReceivedInquiry } from "@/types/inquiry";

export function createInquiry(propertyId: string, message: string, accessToken: string) {
  return apiFetch<{ inquiry: Inquiry }>(`/api/properties/${propertyId}/inquiries`, {
    method: "POST",
    body: { message },
    accessToken,
  });
}

export function listPropertyInquiries(propertyId: string, accessToken: string) {
  return apiFetch<{ inquiries: Inquiry[] }>(`/api/properties/${propertyId}/inquiries`, {
    accessToken,
  });
}

export function listMyInquiries(accessToken: string) {
  return apiFetch<{ inquiries: MyInquiry[] }>("/api/inquiries/mine", { accessToken });
}

export function listReceivedInquiries(accessToken: string) {
  return apiFetch<{ inquiries: ReceivedInquiry[] }>("/api/inquiries/received", { accessToken });
}
