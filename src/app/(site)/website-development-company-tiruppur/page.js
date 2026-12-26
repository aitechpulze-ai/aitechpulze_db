import BusinessPage from "@/components/BusinessPage";
import { buildMetadata } from "@/lib/seo";

const offer = {
  path: "/website-development-company-tiruppur",
  title: "Website Development Company in Tiruppur",
  intro:
    "Fast, mobile-friendly business websites for textile exporters, garment units, local brands, and startups in Tiruppur. Built with Next.js for strong SEO and fast loading.",
  price: "Starting from ₹9,999",
  scope:
    "Custom responsive design, WhatsApp lead integration, contact forms, basic on-page SEO, Google Search Console setup, and mobile speed optimization. Delivered online with weekly WhatsApp updates.",
  work: "viorah",
  question: "How long does it take to build a website in Tiruppur?",
  answer:
    "Most business websites are completed in 7 to 14 days depending on the number of pages and content readiness.",
};

export const metadata = buildMetadata({
  title: offer.title,
  description: offer.intro,
  path: offer.path,
});

export default function Page() {
  return <BusinessPage offer={offer} />;
}
