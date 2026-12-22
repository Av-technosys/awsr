import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Terms & Conditions | Agarwal Women’s Scholars (AWS) Residency",
  description: "Read AWS Residency’s terms on admission eligibility, residence rules, rooms, meals, fees and visits before you apply for accommodation in Jaipur.",
};

export default function PageLayout({ children }: { children: ReactNode }) {
  return children;
}
