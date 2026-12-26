import Link from "next/link";
import { Page, Contact, Questions, panel, heading } from "@/components/Market";
import { getProjectBySlug } from "@/content/work";
import { terms } from "@/content/offers";

export default function BusinessPage({ offer }) {
  const example = getProjectBySlug(offer.work);
  return <Page title={offer.title} intro={offer.intro}>
    <div className={panel}>
      <h2 className={heading}>{offer.price}</h2>
      <p>{offer.scope}</p>
      <p className="my-5 text-sm">{terms}</p>
      <Contact topic={offer.title} />
    </div>
    <section>
      <h2 className={heading}>From our portfolio</h2>
      <p>{example.summary}</p>
      <Link className="text-cyan-300" href={"/work/" + offer.work}>View {example.name} →</Link>
    </section>
    <Questions items={[[offer.question,offer.answer],["How do we work together?", "We discuss, build and deliver online across Tamil Nadu, with weekly WhatsApp updates."]]} />
  </Page>;
}
