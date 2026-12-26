import Link from "next/link";
import InternshipForm from "@/components/forms/InternshipForm";
import InternshipPlans from "@/components/forms/InternshipsHero";
import { Page, Questions, Contact, grid, panel, heading } from "@/components/Market";
import { tracks } from "@/content/offers";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Online Internship in Tamil Nadu with Certificate — 15 & 30 Days",
  description: "Join anytime from anywhere in Tamil Nadu. Choose 15 days for ₹999 or 30 days for ₹1,999 with mentor guidance and a verifiable certificate.",
  path: "/academy/internships"
});

export default function InternshipsPage() {
  return <Page title="Online Internship for Students in Tamil Nadu with Certificate"
    intro="100% online internship for students across Tamil Nadu — Chennai, Coimbatore, Madurai, Trichy, Salem, Tiruppur and every district. Attend from home, no travel needed. Join anytime without waiting for a batch. Your 15 or 30 days count from your joining date.">
    <Contact student topic="an online internship in Tamil Nadu" />
    <InternshipPlans />
    <section>
      <h2 className={heading}>Explore the syllabus</h2>
      <div className={grid}>
        {tracks.map(([slug,title,skills]) => <Link className={panel + " hover:border-cyan-300"} key={slug} href={"/academy/internships/" + slug}>
          <h3 className="text-xl text-cyan-300 mb-2">{title} →</h3>{skills}
        </Link>)}
      </div>
    </section>
    <Questions items={[
      ["Who can apply for an online internship in Tamil Nadu?", "Students across Tamil Nadu can apply with college and contact details. Your resume is optional. Send any college requirements before joining."],
      ["How many hours a day should I plan for?", "Share your class schedule and confirm the daily hours, attendance requirements and any college report format with the team before paying."],
      ["How do I pay and get a receipt?", "After acceptance, confirm the payment method and refund terms with info@aitechpulze.com. Keep your payment reference and use it to request a receipt."],
      ["When can I verify my certificate?", "Complete your assigned work and attendance requirements. Once your certificate is issued, enter its ID on the verification page."]
    ]} />
    <div className={grid}>
      <div className={panel + " text-center"}>
        <p className="text-xs uppercase tracking-widest text-cyan-300">Sample only · Not valid</p>
        <h2 className="font-serif text-3xl text-white my-5">Certificate of Completion</h2>
        <p>AiTechPulze certifies that [Student Name] completed a 30-day online internship in Web Development.</p>
        <p className="font-mono mt-4">[Joining date] – [End date] · ID SAMPLE</p>
      </div>
      <div className="space-y-4 self-center">
        <Link className="block text-cyan-300" href="/refund-policy">Refund policy →</Link>
        <a className="block text-cyan-300" href="/college.pdf">College programme overview (PDF) ↓</a>
        <Link className="block text-cyan-300" href="/academy/projects">Final-year and IEEE project guidance →</Link>
      </div>
    </div>
    <section id="apply" className={panel + " scroll-mt-28 mx-auto max-w-3xl"}>
      <h2 className={heading}>Apply for an online internship</h2>
      <InternshipForm />
    </section>
  </Page>;
}
