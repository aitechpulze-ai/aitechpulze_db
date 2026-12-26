import Link from "next/link";
import { site } from "@/content/site";
import SpotlightCard from "./SpotlightCard";
import HeroMotion from "./HeroMotion";
import FloatingDashboard from "./FloatingDashboard";
import styles from "./Hero.module.css";

const tech = ["React", "Next.js", "Python", "TypeScript", "Node.js", "PostgreSQL", "Flutter", "TensorFlow", "AWS", "Docker"];

export default function HeroSection() {
  return <HeroMotion>
    <div className={styles.cyan} />
    <div className={styles.violet} />
    <div className={styles.floor} />
    <div className={styles.layout}>
      <div className={styles.copy}>
        <p className={styles.badge}>MSME Registered · {site.msme}</p>
        <h1><span>Websites, Apps &amp; AI Tools</span>{" "}for Startups and Businesses in Tamil Nadu</h1>
        <p className={styles.intro}>{site.subtext}</p>
        <div className={styles.pricing}>
          <span>Websites from <strong>₹4,999</strong></span>
          <span aria-hidden="true">·</span>
          <span>Business sites from <strong>₹9,999</strong></span>
          <span aria-hidden="true">·</span>
          <span className={styles.rating}>⭐ <strong>4.8</strong> on Google</span>
        </div>
        <div className={styles.actions}>
          <Link href="/get-quote">
            <SpotlightCard className={styles.heroCard} contentClassName={styles.heroBody}>
              <small>For Businesses</small>
              <strong>Get a Quote ↗</strong>
            </SpotlightCard>
          </Link>
          <Link href="/academy/internships">
            <SpotlightCard className={styles.heroCard} contentClassName={styles.heroBody}>
              <small>For Students</small>
              <strong>Online Internships &amp; Projects ↗</strong>
            </SpotlightCard>
          </Link>
        </div>
        <div className={styles.tags}>
          <span>✓ Weekly WhatsApp updates</span>
          <span>Join Anytime 🎓</span>
        </div>
      </div>
      <FloatingDashboard />
    </div>
    <div className={styles.rail}>
      <div className={styles.marquee}>
        {[0, 1].map(copy => <div key={copy} aria-hidden={copy === 1}>
          {tech.map(name => <span key={name}>{name}</span>)}
        </div>)}
      </div>
    </div>
  </HeroMotion>;
}
