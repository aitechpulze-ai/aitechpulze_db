import SpotlightCard from "./SpotlightCard";
import Link from "next/link";
import { industries } from "@/content/industries";
import { techCategories } from "@/content/services";
import styles from "./Hero.module.css";

const steps = [
  ["Discover", "We understand your business goals, users, and constraints."],
  ["Design", "Wireframes, UI mockups, and an architecture plan before any code."],
  ["Develop", "Clean, tested code shipped in regular milestones."],
  ["Launch", "Deployment, DNS, monitoring, and a smooth go-live."],
  ["Support", "Post-launch support and improvements based on real usage."],
];

const layers = [
  ["Frontend", "React / Next.js", <path key="globe" d="M2 12h20M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20M12 2C5 8 5 16 12 22 19 16 19 8 12 2Z" />],
  ["API", "Node.js / Python", <path key="api" d="M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14M8 8a6 6 0 0 0 0 8M16 8a6 6 0 0 1 0 8M12 10a2 2 0 1 0 0 4 2 2 0 1 0 0-4" />],
  ["Database", "PostgreSQL", <path key="data" d="M3 5c0-4 18-4 18 0S3 9 3 5v14c0 4 18 4 18 0V5M3 12c0 4 18 4 18 0" />],
  ["Cloud", "AWS / Vercel", <path key="cloud" d="M17 19H8a7 7 0 1 1 7-9h2a4.5 4.5 0 1 1 0 9Z" />],
];

export default function HomeSections() {
  return <>
    <section id="how-we-work">
      <h2>How We <span className="text-gradient-flow">Work</span></h2>
      <ol className={styles.steps}>
        {steps.map(([title, description], index) =>
          <li key={title}>
            <SpotlightCard className="h-full" contentClassName={styles.tile}>
              <span className={styles.number}>0{index + 1}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </SpotlightCard>
          </li>
        )}
      </ol>
    </section>

    <section id="technology" className={styles.technology}>
      <h2>Technology <span className="text-gradient-flow">Ecosystem</span></h2>
      <p className={styles.subtitle}>We choose the tools for each project based on your users, data and deployment needs.</p>
      <div className={styles.stack}>
        {techCategories.map(({category, items}) =>
          <div key={category}>
            <h3>{category}</h3>
            <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
          </div>
        )}
      </div>
      <SpotlightCard className="mt-10" contentClassName={styles.architecture}>
        <h3>Full-Stack Architecture</h3>
        <ol>
          {layers.map(([name, tools, icon]) => <li key={name}>
            <span>
              <svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">{icon}</svg>
            </span>
            <strong>{name}</strong>
            <small>{tools}</small>
          </li>)}
        </ol>
      </SpotlightCard>
    </section>

    <section id="industries">
      <h2>Industries We <span className="text-gradient-flow">Serve</span></h2>
      <p className={styles.subtitle}>Explore the software we build for businesses across Tamil Nadu.</p>
      <div className={styles.sectors}>
        {industries.map(({slug, name, icon, desc}) =>
          <Link key={slug} href={"/industries#" + slug}>
            <SpotlightCard className="h-full" contentClassName={styles.tile}>
              <div aria-hidden="true">{icon}</div>
              <h3>{name}</h3>
              <p>{desc}</p>
            </SpotlightCard>
          </Link>
        )}
      </div>
      <div className={styles.links + " mt-8"}>
        <Link href="/industries">Explore All Industries <span aria-hidden="true">→</span></Link>
      </div>
    </section>
  </>;
}
