import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Privacy Policy | Agarwal Women’s Scholars (AWS) Residency Jaipur",
  description: "Read how AWS Residency collects and uses enquiry details, handles student photos and CCTV safety, and how you can update or remove your information.",
};

export default function PageLayout({ children }: { children: ReactNode }) {
  return children;
}
