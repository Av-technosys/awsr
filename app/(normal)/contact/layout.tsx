import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Contact & Admission Enquiry | AWS Residency Jaipur",
  description: "Contact AWS Residency, a girls' hostel run by Shri Agrasen Progressive Foundation in Jaipur. Call +917240259000 for admission and fee enquiries.",
};

export default function PageLayout({ children }: { children: ReactNode }) {
  return children;
}
