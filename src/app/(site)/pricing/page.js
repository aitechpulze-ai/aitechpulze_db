import { Page, panel, heading, Contact } from "@/components/Market";
import { terms } from "@/content/offers";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Website, App & AI Development Pricing in Tamil Nadu",
  description: "Compare project estimates, from ₹4,999 landing pages to ₹49,999 SaaS MVPs. Get an online quote for your business.",
  path: "/pricing"
});

const prices = [
  ["Landing page","4,999"], ["Business website","9,999"], ["E-commerce","19,999"],
  ["Web app / dashboard","24,999"], ["Mobile app MVP","39,999"], ["AI / WhatsApp chatbot","9,999"],
  ["Custom AI / ML","19,999"], ["CRM / ERP / billing","39,999"], ["SaaS MVP","49,999"],
  ["Data dashboard","14,999"], ["Maintenance","1,999/month"]
];

export default function Pricing() {
  return <Page title="Project pricing" intro={terms}>
    <div className="grid md:grid-cols-3 gap-5">
      {[["Starter","9,999","5 pages, WhatsApp button, contact form and basic SEO."],
        ["Growth","24,999","Discuss your web app, customer portal or dashboard."],
        ["Business","49,999","Plan a SaaS MVP or a full build with deployment."]].map(([name,price,body]) =>
        <section key={name} className={panel}>
          <h2 className="text-cyan-300 font-semibold">{name}</h2>
          <p className="text-3xl font-bold text-white my-4">₹{price}+</p>{body}
        </section>)}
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
