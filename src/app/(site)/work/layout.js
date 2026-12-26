import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Software Project Case Studies in Tamil Nadu",
  description: "Explore our web, mobile and AI portfolio, including logistics, e-commerce and education projects.",
  path: "/work"
});

export default function Layout({ children }) {
  return children;
}
