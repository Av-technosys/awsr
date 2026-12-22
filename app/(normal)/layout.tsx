import type { Metadata } from "next";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";

export const metadata: Metadata = {
  title: "Girls Hostel in Jaipur for Students | Agarwal Women’s Residency",
  description: "AWS Residency is an affordable girls' hostel in Jaipur run by the Agarwal Charitable Trust, offering 24×7 CCTV, Wi-Fi, AC rooms, and veg meals. Enquire today.",
};

async function getYear() {
  "use cache";
  return new Date().getFullYear();
}

export default async function NormalLayout({ children }: LayoutProps<"/">) {
  const year = await getYear();
  return (
    <>
      <Header />
      {children}
      <Footer year={year} />
    </>
  );
}
