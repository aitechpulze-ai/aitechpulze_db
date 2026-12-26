import { buildMetadata } from "@/lib/seo";
import Link from "next/link";
import { business } from "@/content/offers";
import ServicesClient from "./ServicesClient";

export const metadata = buildMetadata({
  title: "Services | Intelligent Software Engineering",
  description: "Web & App Development, AI & Automation, SaaS/ERP/CRM, UI/UX Design, Cloud, DevOps & SEO in Coimbatore & Tiruppur.",
  path: "/services",
  keywords: [
    "software services Coimbatore",
    "web development company Tiruppur",
    "SaaS development Tamil Nadu",
    "ERP CRM development Coimbatore",
    "AI automation services Tiruppur",
    "mobile app developers Coimbatore",
    "DevOps consulting Tamil Nadu",
    "SEO services Tiruppur"
  ]
});

export default function ServicesPage() {
  return <>
    <ServicesClient />
    <nav className="max-w-5xl mx-auto px-5 pb-12 grid gap-4 sm:grid-cols-2 text-cyan-300">
      {business.map(item => <Link key={item.path} href={item.path}>{item.title} →</Link>)}
      <Link href="/pricing">Compare pricing →</Link>
      <Link href="/work">Browse case studies →</Link>
    </nav>
  </>;
}
