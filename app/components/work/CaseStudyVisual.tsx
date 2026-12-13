import type { CaseStudy } from "@/app/data/case-studies";
import { DashboardMock } from "./DashboardMock";
import { StoreMock } from "./StoreMock";

export function CaseStudyVisual({ visual, size = "card" }: { visual: CaseStudy["visual"]; size?: "card" | "featured" | "page" }) {
  return visual === "store" ? <StoreMock size={size} /> : <DashboardMock visual={visual} />;
}
