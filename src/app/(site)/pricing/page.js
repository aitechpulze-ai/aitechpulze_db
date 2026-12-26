import Link from "next/link";
import { Page, panel, heading, Contact } from "@/components/Market";
import { terms } from "@/content/offers";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Website, App & AI Development Pricing in Tamil Nadu",
  description: "Compare project estimates, from ₹4,999 landing pages to ₹49,999 SaaS MVPs. Get an online quote for your business.",
  path: "/pricing"
});

const plans = [
  {
    name: "Starter",
    price: "9,999",
    summary: "Ideal for local businesses and personal brands.",
    features: [
      "Up to 5 responsive pages",
      "WhatsApp lead button & contact form",
      "Basic on-page SEO setup",
      "Mobile speed optimization",
    ],
    cta: "Get Starter Quote",
  },
  {
    name: "Growth",
    price: "24,999",
    summary: "For growing teams needing portals or web apps.",
    features: [
      "Custom web app or customer portal",
      "Admin dashboard & database setup",
      "API / payment gateway integration",
      "Weekly WhatsApp progress updates",
    ],
    cta: "Discuss Growth Plan",
  },
  {
    name: "Business",
    price: "49,999",
    summary: "Full SaaS MVP or custom product build.",
    features: [
      "End-to-end SaaS MVP architecture",
      "Authentication, roles & core workflows",
      "Production deployment & setup",
      "Post-launch handover & support",
    ],
    cta: "Plan Business Build",
  },
];

const prices = [
  ["Landing page","4,999"], ["Business website","9,999"], ["E-commerce store","19,999"],
  ["Web app / portal","24,999"], ["Data dashboard","14,999"], ["Mobile app MVP","39,999"],
  ["AI / WhatsApp chatbot","9,999"], ["Custom AI / ML model","19,999"],
  ["CRM / ERP / billing","39,999"], ["SaaS MVP","49,999"],
  ["Maintenance","1,999/month"]
];

export default function Pricing() {
  return <Page title="Project pricing" intro={terms}>
    <div className="grid md:grid-cols-3 gap-5">
      {plans.map((plan) => (
        <section key={plan.name} className={panel + " flex flex-col"}>
          <h2 className="text-cyan-300 font-semibold">{plan.name}</h2>
          <p className="text-3xl font-bold text-white my-4">₹{plan.price}+</p>
          <p className="text-sm text-white/75 mb-4">{plan.summary}</p>
          <ul className="space-y-2 text-sm text-white/80 list-disc pl-5 mb-6 flex-1">
            {plan.features.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <Link
            href={`/get-quote?plan=${encodeURIComponent(plan.name)}`}
            className="inline-flex items-center justify-center rounded-xl px-4 py-2.5 text-sm font-semibold text-white border border-cyan-400/30 bg-cyan-500/10 hover:bg-cyan-500/20 transition-colors"
          >
            {plan.cta} →
          </Link>
        </section>
      ))}
    </div>
    <section>
      <h2 className={heading}>Starting prices by service</h2>
      <dl>{prices.map(([name,price]) => <div key={name} className="flex justify-between gap-4 border-b border-white/10 py-4">
        <dt>{name}</dt><dd className="font-bold text-white">₹{price}+</dd>
      </div>)}</dl>
    </section>
    <Contact topic="a project estimate" />
    <a className="inline-block text-cyan-300" href="/client.pdf">Download the client overview (PDF) ↓</a>
  </Page>;
}
