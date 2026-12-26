import BusinessPage from "@/components/BusinessPage";
import { business } from "@/content/offers";
import { buildMetadata } from "@/lib/seo";

const offer = business.find(item => item.path === "/textile-garment-software-tiruppur");
export const metadata = buildMetadata({ title: offer.title, description: offer.intro, path: offer.path });

export default function Page() {
  return <BusinessPage offer={offer} />;
}
