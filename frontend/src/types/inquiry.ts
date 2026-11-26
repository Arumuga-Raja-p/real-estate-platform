export interface InquirySender {
  id: string;
  name: string;
}

export interface Inquiry {
  id: string;
  propertyId: string;
  senderId: string;
  message: string;
  createdAt: string;
  sender: InquirySender;
}

export interface MyInquiryPropertyPreview {
  id: string;
  title: string;
  city: string;
  locality: string;
  price: string;
  images: { url: string }[];
}

export interface MyInquiry {
  id: string;
  message: string;
  createdAt: string;
  property: MyInquiryPropertyPreview;
}

export interface ReceivedInquiry {
  id: string;
  message: string;
  createdAt: string;
  sender: InquirySender;
  property: MyInquiryPropertyPreview;
}
