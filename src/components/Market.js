import Link from "next/link";
import { site } from "@/content/site";
import { generateFAQSchema } from "@/lib/seo";

export const grid = "grid gap-5 sm:grid-cols-2";
export const panel = "rounded-2xl border border-white/10 bg-[#101527] p-6";
export const action = "inline-block rounded-full bg-cyan-300 px-6 py-3 font-bold text-slate-950 hover:bg-cyan-100";
export const heading = "text-3xl font-bold text-white tracking-tight mb-5";

export function Page({ title, intro, children }) {
  return <div className="relative isolate overflow-hidden">
    <div className="absolute inset-x-0 top-0 h-[34rem] -z-10 bg-[radial-gradient(ellipse_at_top_right,#153650,transparent_65%)]" />
    <div className="mx-auto max-w-6xl px-5 py-14 md:py-20 space-y-12 text-slate-300 leading-7">
      <header className="max-w-4xl">
        <div className="mb-5 text-xs font-bold tracking-[0.2em] uppercase text-cyan-300">AiTechPulze / Tamil Nadu</div>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.1] text-balance">{title}</h1>
        <p className="mt-6 max-w-3xl text-lg leading-8">{intro}</p>
      </header>
      {children}
    </div>
  </div>;
}

export function Questions({ items }) {
  const schema = generateFAQSchema(items.map(([question, answer]) => ({question, answer})));
  return <section>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema)}} />
    <h2 className={heading}>Frequently asked questions</h2>
    {items.map(([q,a]) => <details key={q} className="border-b border-white/15 py-4">
      <summary className="cursor-pointer text-white font-semibold">{q}</summary>
      <p className="mt-3 max-w-3xl">{a}</p>
    </details>)}
  </section>;
}

export function Contact({ topic, student = false }) {
  const message = student ? "I want to apply for " : "I would like to discuss ";
  return <div className="flex flex-wrap gap-5 items-center">
    <Link className={action} href={student ? "/academy/internships#apply" : "/get-quote"}>{student ? "Apply online" : "Get a Quote"}</Link>
    <a className="font-semibold text-emerald-300 hover:underline" href={"https://wa.me/" + site.contact.whatsapp + "?text=" + encodeURIComponent(message + topic)}>{student ? "Apply on WhatsApp" : "Chat on WhatsApp"} ↗</a>
  </div>;
}
