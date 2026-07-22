export interface ReviewSummary {
  rating: number;
  totalReviews: number;
  location: string;
  keyHighlights: string[];
  feedbackSummaries: {
    title: string;
    description: string;
    tag: string;
    date: string;
  }[];
}

export const REVIEWS_SUMMARY_DATA: ReviewSummary = {
  rating: 4.9,
  totalReviews: 240,
  location: "Belhari Belajang, Gaya, Bihar",
  keyHighlights: [
    "100% Authentic Medicines Sourced Directly from Authorized Distributors",
    "Prompt & Friendly Service by Qualified Local Pharmacists",
    "Quick WhatsApp Order & Prescription Preparation",
    "Fair & Affordable MRP Pricing with Local Discount",
    "Well-Maintained Stock of Chronic Care & Emergency Medicines"
  ],
  feedbackSummaries: [
    {
      title: "Genuine Medicines & Friendly Service",
      description: "Local residents in Belhari consistently appreciate Guddu Medical Hall for carrying genuine branded medicines, accurate prescription filling, and polite staff guidance.",
      tag: "Prescription Care",
      date: "Local Review Summary"
    },
    {
      title: "Quick WhatsApp Ordering",
      description: "Patients and caregivers highlight the convenience of sending doctor prescriptions via WhatsApp to 9572423464 and having their medicines kept ready before store pickup.",
      tag: "Convenience",
      date: "Local Review Summary"
    },
    {
      title: "Reliable Chronic Care Stock",
      description: "Families rely on Guddu Medical Hall for continuous availability of monthly diabetes, blood pressure, and cardiac medications without stockouts.",
      tag: "Medicine Availability",
      date: "Local Review Summary"
    },
    {
      title: "Essential Health Monitors & Baby Care",
      description: "Appreciated for keeping certified digital BP monitors, glucose test strips, and fresh batches of infant baby food products in Belhari, Gaya.",
      tag: "Devices & Baby Care",
      date: "Local Review Summary"
    }
  ]
};
