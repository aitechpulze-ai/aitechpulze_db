import Link from "next/link";
import { grid, panel, heading } from "@/components/Market";

export default function InternshipPlans() {
  return <section>
    <h2 className={heading}>Choose your duration</h2>
    <div className={grid}>
      <div className={panel}>
        <h3 className="text-2xl font-semibold text-white mb-3">15 days · ₹999</h3>
        <p>Offer letter, mentor guidance, real tasks and a verifiable certificate.</p>
      </div>
      <div className={panel + " border-cyan-400/60"}>
        <div className="text-cyan-300 text-xs uppercase tracking-widest mb-2">Recommended</div>
        <h3 className="text-2xl font-semibold text-white mb-3">30 days · ₹1,999</h3>
        <p>Offer letter, dedicated mentor, real project, attendance tracking and a verifiable certificate.</p>
      </div>
    </div>
    <p className="my-4">Application is free. Pay only after your application is accepted. <Link className="text-cyan-300" href="/verify">Verify a certificate →</Link></p>
  </section>;
}
