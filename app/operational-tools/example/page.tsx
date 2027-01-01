import type { Metadata } from "next";
import SiteShell from "@/app/components/site/SiteShell";
import ExamplePage from "./ExamplePage";

export const metadata: Metadata = {
  title: "Example dashboards you can play | World Shift Technologies",
  description:
    "Five example dashboards you can play: distribution, marketing, engineering, web design and managed services. Each one is made to fit the work. Made-up companies and numbers.",
  alternates: { canonical: "/operational-tools/example" },
};

export default function OperationalToolsExamplePage() {
  return (
    <SiteShell hello="Hi Drew, I tried your example dashboard. This is ">
      <ExamplePage />
    </SiteShell>
  );
}
