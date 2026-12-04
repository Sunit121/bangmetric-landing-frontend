import type { Metadata } from "next";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import IndustriesShowcase from "./industries-showcase";
import WhyBangmetric from "./why-bangmetric";
import ExploreServices from "./explore-services";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description:
    "BANGMETRIC helps organizations across industries streamline operations, improve service experiences, and maximize the value of their ServiceNow investment.",
};

export default function IndustriesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navigation />
      <main>{children}</main>
      <IndustriesShowcase />
      <WhyBangmetric />
      <ExploreServices />
      <Footer />
    </>
  );
}
