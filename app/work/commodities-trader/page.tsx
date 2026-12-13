import { CaseStudyPage, caseStudyMetadata } from "@/app/components/work/CaseStudyPage";
import { getCaseStudy } from "@/app/data/case-studies";

const study = getCaseStudy("commodities-trader");

export const metadata = caseStudyMetadata(study);

export default function CommoditiesTraderPage() {
  return <CaseStudyPage study={study} />;
}
