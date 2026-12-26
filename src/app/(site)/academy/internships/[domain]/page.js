import { notFound } from "next/navigation";
import { Page, Contact, Questions, heading } from "@/components/Market";
import InternshipPlans from "@/components/forms/InternshipsHero";
import { tracks } from "@/content/offers";
import { buildMetadata, SITE } from "@/lib/seo";

export function generateStaticParams() {
  return tracks.map(([domain]) => ({domain}));
}

async function getTrack(params) {
  const { domain } = await params;
  return tracks.find(([slug]) => slug === domain) || notFound();
}

export async function generateMetadata({ params }) {
  const [slug,title,skills] = await getTrack(params);
  return buildMetadata({title, description: title + ". " + skills, path: "/academy/internships/" + slug});
}

export default async function Track({ params }) {
  const [,title,skills,project] = await getTrack(params);
  const course = {
    "@context": "https://schema.org", "@type": "Course", name: title, description: skills,
    provider: { "@type": "Organization", name: SITE.name, url: SITE.url },
    hasCourseInstance: [15,30].map(days => ({
      "@type": "CourseInstance", courseMode: "online", courseWorkload: "P" + days + "D"
    }))
  };
  return <Page title={title} intro={title + " — join anytime from anywhere in Tamil Nadu. Work from home with a mentor for 15 or 30 days from your joining date."}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(course)}} />
    <section>
      <h2 className={heading}>Syllabus and example project</h2>
      <p>{skills}</p><p className="mt-3">Example for the 30-day track — {project}</p>
    </section>
    <section>
      <h2 className={heading}>Program details</h2>
      <ul className="mt-3 space-y-2 text-sm text-white/80 list-disc pl-5">
        <li>Flexible remote schedule: about 1 hour/day from your joining date — join anytime, no fixed batch.</li>
        <li>Application: free to apply and resume is optional for beginners and students.</li>
        <li>Fees & payment: ₹999 (15 days) / ₹1,999 (30 days), paid via UPI after acceptance confirmation.</li>
        <li>Deliverables: offer letter, project report support for college submission, and a verifiable completion certificate.</li>
        <li>Refund guarantee: 100% refund if a certificate is not provided after successful completion. See our <a href="/refund-policy" className="underline text-[#00F0FF]">refund policy</a>.</li>
      </ul>
    </section>
    <InternshipPlans />
    <Contact student topic={title} />
    <Questions items={[
      ["How do I join the " + title + " programme?", "Select the matching domain and duration in the application (resume is optional). Confirm your 1 hour/day schedule with the team after acceptance. You can start without waiting for a batch."],
      ["How do I pay and is there a refund policy?", "Payment is accepted via UPI after acceptance. Please review our /refund-policy page for refund terms before enrolling."],
      ["Will I get a project report and certificate?", "Yes, completing the tasks includes mentor review, project report guidance for college submission, and an internship completion certificate."],
    ]} />
  </Page>;
}
