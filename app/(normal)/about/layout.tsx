import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "About AWS Residency | Best Girls' Hostel in Jaipur",
  description: "AWS Residency, run by Shri Agrasen Progressive Foundation, supports girls pursuing higher education and competitive exam preparation in Jaipur. Call us.",
};

export default function PageLayout({ children }: { children: ReactNode }) {
  return children;
}
