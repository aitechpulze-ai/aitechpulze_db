import { buildMetadata } from "@/lib/seo";
import { Questions } from "@/components/Market";
import { site } from "@/content/site";
import AcademicHubClient from "@/components/AcademicHubClient";
import { work } from "@/content/work";

export const metadata = buildMetadata({
  title: "Final Year & IEEE Project Guidance in Tamil Nadu",
  description:
    "IEEE projects, final year projects, research support, and innovation projects. Get WhatsApp project mentorship from AiTechPulze.",
  path: "/academy/projects",
});

const EXCLUDE = ["pkroutex", "iprintzone", "adhvaya-jewellery"];

export default function AcademicHubPage() {
  const academicProjects = work.filter((p) => !EXCLUDE.includes(p.slug));
  return (
    <div className="bg-[#03040B] min-h-screen">
      <AcademicHubClient projects={academicProjects} whatsapp={site.contact.whatsapp} />
      <div className="max-w-5xl mx-auto px-6 py-12 text-slate-300">
        <Questions items={[["How much does final year & IEEE project guidance cost?", "Guidance starts at ₹4,999. Share your department, reference paper, deadline and review requirements for a quote. Publication is not guaranteed."]]} />
      </div>
    </div>
  );
}
