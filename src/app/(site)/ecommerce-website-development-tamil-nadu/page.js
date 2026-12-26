import BusinessPage from "@/components/BusinessPage";
import { buildMetadata } from "@/lib/seo";

const offer = {
  path: "/ecommerce-website-development-tamil-nadu",
  title: "E-Commerce Website Development in Tamil Nadu",
  intro:
    "Launch a fast, mobile-first online store for your brand in Tamil Nadu. Product catalogs, shopping cart, UPI/payment gateway integration, and SEO built in.",
  price: "Starting from ₹19,999+",
  scope:
    "Custom storefront design, product & category management, cart & checkout flow, UPI/Razorpay integration, WhatsApp order notifications, and core SEO setup.",
  work: "iprintzone",
  question: "Do you integrate UPI and online payments?",
  answer:
    "Yes. We integrate UPI, cards, and netbanking through trusted payment gateways like Razorpay so customers can pay securely from mobile or desktop.",
};

export const metadata = buildMetadata({
  title: offer.title,
  description: offer.intro,
  path: offer.path,
});

export default function Page() {
  return <BusinessPage offer={offer} />;
}
