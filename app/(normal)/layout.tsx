import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";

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
