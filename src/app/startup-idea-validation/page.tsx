import { buildPillarMetadata, SeoPillarPage } from "@/components/SeoPillarPage";
import { getSeoPillar } from "@/lib/seo-pages";

export const revalidate = 3600;
const data = getSeoPillar("startup-idea-validation");
export const metadata = buildPillarMetadata(data);

export default function Page() {
  return <SeoPillarPage data={data} />;
}
