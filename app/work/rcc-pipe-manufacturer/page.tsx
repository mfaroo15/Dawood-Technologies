import { CaseStudyPage, caseStudyMetadata } from "@/app/components/work/CaseStudyPage";
import { getCaseStudy } from "@/app/data/case-studies";

const study = getCaseStudy("rcc-pipe-manufacturer");

export const metadata = caseStudyMetadata(study);

export default function RccPipeManufacturerPage() {
  return <CaseStudyPage study={study} />;
}
