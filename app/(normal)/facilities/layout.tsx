import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Hostel Facilities, Amenities & Fees | AWS Residency Jaipur",
  description: "Girls' hostel run by Shri Agrasen Progressive Foundation with Wi-Fi, 24×7 CCTV, and veg meals. View AWS Residency facilities and fees from ₹2,100/month.",
};

export default function PageLayout({ children }: { children: ReactNode }) {
  return children;
}
