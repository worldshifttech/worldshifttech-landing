import type { Metadata } from "next";
import SiteShell from "@/app/components/site/SiteShell";
import ExamplePage from "./ExamplePage";

export const metadata: Metadata = {
  title: "An example client dashboard you can play | World Shift Technologies",
  description:
    "Run a few minutes of someone's day with a dashboard made for them: a bakery, a heating repair crew or a wedding planner. Made-up people and numbers.",
  alternates: { canonical: "/operational-tools/example" },
};

export default function OperationalToolsExamplePage() {
  return (
    <SiteShell hello="Hi Drew, I tried your example dashboard. This is ">
      <ExamplePage />
    </SiteShell>
  );
}
