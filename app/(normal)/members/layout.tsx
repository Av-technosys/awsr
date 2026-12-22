import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Trustees & Members | Agarwal Women’s Scholars Residency Jaipur",
  description: "Meet the trustees behind Agarwal Women’s Scholars (AWS) Residency, supporting girls’ higher education. Want to join as a member or trustee? Contact us today.",
};

export default function PageLayout({ children }: { children: ReactNode }) {
  return children;
}
