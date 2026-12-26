import BusinessPage from "@/components/BusinessPage";
import { buildMetadata } from "@/lib/seo";

const offer = {
  path: "/digital-marketing-agency-tiruppur",
  title: "Digital Marketing Agency in Tiruppur",
  intro:
    "Grow your Tiruppur business with local SEO, Google Business Profile optimization, social media strategy, and high-converting landing pages designed to bring real leads.",
  price: "Custom monthly plans",
  scope:
    "Local SEO for Tiruppur & Coimbatore search terms, Google Business Profile optimization, landing page optimization, WhatsApp inquiry funnels, and monthly performance reporting.",
  work: "pkroutex",
  question: "Do you work with textile and garment businesses in Tiruppur?",
  answer:
    "Yes. We build SEO-focused websites, lead funnels, and digital visibility plans tailored for Tiruppur textile units, exporters, and local service brands.",
};

export const metadata = buildMetadata({
  title: offer.title,
  description: offer.intro,
  path: offer.path,
});

export default function Page() {
  return <BusinessPage offer={offer} />;
}
