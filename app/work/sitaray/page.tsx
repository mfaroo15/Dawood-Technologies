import { CaseStudyPage, caseStudyMetadata } from "@/app/components/work/CaseStudyPage";
import { getCaseStudy } from "@/app/data/case-studies";

const study = getCaseStudy("sitaray");

export const metadata = caseStudyMetadata(study);

export default function SitarayPage() {
  return <CaseStudyPage study={study} />;
}
