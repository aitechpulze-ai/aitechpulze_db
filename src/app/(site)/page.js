import Link from "next/link";
import Image from "next/image";
import styles from "@/components/Hero.module.css";
import SpotlightCard from "@/components/SpotlightCard";
import ServiceArt from "@/components/ServiceArt";
import GoogleReviews from "@/components/GoogleReviews";
import HomeContent from "@/components/HomeContent";
import HomeSections from "@/components/HomeSections";
import HeroSection from "@/components/HeroSection";
import SmoothReveal, { StaggerReveal, StaggerItem } from "@/components/ui/SmoothReveal";
import { heading, Questions, Contact } from "@/components/Market";
import { faq } from "@/content/faq";
import { site } from "@/content/site";
import { work } from "@/content/work";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({title: site.tagline, description: site.subtext, path: "/"});

export default function HomePage() {
  return <div className={styles.home}>
    <HeroSection />
    <div className={styles.fireflies} aria-hidden="true">
      {Array.from({ length: 54 }, (_, i) => (
        <i key={i} style={{
          left: ((i * 61.803 + 3) % 100) + "%",
          top: ((i * 37 + 11) % 101) + "%",
          "--drift-x": ((i % 2 ? 1 : -1) * (28 + i % 53)) + "px",
          "--travel": (5 + i % 5) + "s",
          "--twinkle": (2.7 + i % 4 * .63) + "s",
          animationDelay: "-" + (i * 1.37) + "s, -" + (i * .91) + "s",
        }} />
      ))}
    </div>
    <SmoothReveal delay={0.05} direction="up">
      <p className="px-5 py-5 text-center border-y border-white/10 text-cyan-200">Based in Tiruppur & Coimbatore • Serving startups & businesses across Tamil Nadu • 100% online delivery</p>
    </SmoothReveal>
    <HomeContent>
      <SmoothReveal delay={0.05} direction="up">
        <section>
          <h2 className={heading}>What We <span className="text-gradient-flow">Build</span></h2>
          <StaggerReveal staggerDelay={0.1} className={styles.serviceGrid}>
            {[
              ["Business websites & e-commerce","Show your catalogue, take orders and collect enquiries.","web-development"],
              ["Web apps, dashboards & portals","Track orders and give staff and customers their own views.","custom-software"],
              ["AI chatbots & automation","Answer common questions and route leads on WhatsApp.","ai-chatbot-development"],
              ["Mobile app MVPs","Test your first release with the people who will use it.","mobile-app-development"]
            ].map(([title,body,slug]) => (
              <StaggerItem key={slug}>
                <Link href={"/services/" + slug}>
                  <SpotlightCard className={styles.card} contentClassName={styles.service}>
                    <div>
                      <h3>{title}</h3>
                      <p>{body}</p>
                      <span aria-hidden="true" className={styles.arrow}>↗</span>
                    </div>
                    <ServiceArt slug={slug} />
                  </SpotlightCard>
                </Link>
              </StaggerItem>
            ))}
          </StaggerReveal>
          <p className="my-5 text-center">We discuss, build and deliver projects online, with weekly WhatsApp updates.</p>
          <div className={styles.links}>
            <Link href="/services">All services <span aria-hidden="true">→</span></Link>
            <Link href="/pricing">Compare prices <span aria-hidden="true">→</span></Link>
          </div>
        </section>
      </SmoothReveal>
      <SmoothReveal delay={0.05} direction="up">
        <section>
          <h2 className={heading}>Project <span className="text-gradient-flow">Case Studies</span></h2>
          <p className="mb-6 text-center text-sm text-slate-400">
            <span className="font-semibold text-cyan-300">4 Industry Projects</span>
            {" • "}
            <span className="font-semibold text-violet-300">{work.length - 4} College &amp; AI Projects</span>
            {" • "}
            <span className="font-semibold text-white">{work.length} Total Projects</span>
          </p>
          <StaggerReveal staggerDelay={0.12} className="grid gap-6 md:grid-cols-3">
            {work.slice(0,3).map(item => (
              <StaggerItem key={item.slug} className="flex">
                <article className="group flex w-full">
                  <SpotlightCard
                    className="flex w-full flex-col rounded-3xl border border-white/10 bg-[#070b1a]/80 transition-all duration-500 hover:-translate-y-1.5 hover:border-cyan-400/30 hover:shadow-[0_20px_50px_rgba(0,0,0,0.55),0_0_30px_rgba(0,240,255,0.1)]"
                    contentClassName="flex h-full flex-col"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-3xl bg-[#040714] p-3">
                      <Image
                        src={item.image}
                        alt={item.name + " project preview"}
                        fill
                        className="object-contain p-3 transition-transform duration-700 ease-out group-hover:scale-105"
                        sizes="(min-width:1152px) 360px, (min-width:768px) 32vw, 94vw"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070b1a] via-[#070b1a]/20 to-transparent" />
                      <div className="absolute left-3.5 right-3.5 top-3.5 flex items-center justify-between gap-2">
                        <span className="rounded-full border border-cyan-400/25 bg-[#060b1d]/80 px-2.5 py-1 text-[11px] font-medium text-cyan-200 backdrop-blur-md">
                          {item.category}
                        </span>
                        <span className="rounded-full border border-white/15 bg-[#060b1d]/75 px-2.5 py-1 text-[11px] font-medium text-slate-300 backdrop-blur-md">
                          {item.year}
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="text-xl font-bold tracking-tight text-white transition-colors group-hover:text-cyan-300">
                        {item.name}
                      </h3>
                      <p className="mt-2.5 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-400">
                        {item.summary}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {item.stack.slice(0, 3).map(tech => (
                          <span
                            key={tech}
                            className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[11px] font-medium text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4 text-sm font-medium">
                        {item.url && item.url.startsWith("http") ? (
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`View website for ${item.name} (opens in a new tab)`}
                            className="inline-flex items-center gap-1 text-slate-300 transition-colors hover:text-white"
                          >
                            {item.projectType ? item.projectType : "View live site"} <span aria-hidden="true">↗</span>
                          </a>
                        ) : (
                          <span className="text-xs text-slate-500">Featured Project</span>
                        )}
                        <Link
                          href={"/work/" + item.slug}
                          aria-label={`Case study for ${item.name}`}
                          className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-1.5 text-xs font-semibold text-cyan-200 transition-all hover:bg-cyan-400/20 hover:text-white"
                        >
                          Case study <span aria-hidden="true">→</span>
                        </Link>
                      </div>
                    </div>
                  </SpotlightCard>
                </article>
              </StaggerItem>
            ))}
          </StaggerReveal>
          <div className={styles.links + " mt-6"}><Link href="/work">Explore our work <span aria-hidden="true">→</span></Link></div>
        </section>
      </SmoothReveal>
      <SmoothReveal delay={0.05} direction="up">
        <section aria-labelledby="google-reviews" className="scroll-mt-28">
          <h2 id="google-reviews" className={heading}>
            Rated <span className="text-amber-300">4.8★</span> on Google
          </h2>
          <p className="mb-6">Real reviews from our clients and students across Tamil Nadu</p>
          <GoogleReviews />
        </section>
      </SmoothReveal>
      <SmoothReveal delay={0.05} direction="up">
        <HomeSections />
      </SmoothReveal>
      <SmoothReveal delay={0.05} direction="up">
        <Questions items={faq} />
      </SmoothReveal>
      <SmoothReveal delay={0.05} direction="up">
        <div className={styles.closing}>
          <Contact topic="a project in Tamil Nadu" />
          <div className={styles.signal} aria-hidden="true">
            {[8,14,24,40,20,55,70,34,13,26,52,30,18,9,26,12,6].map((height,index) =>
              <i key={index} style={{height,animationDelay: -index * .18 + "s"}} />
            )}
          </div>
        </div>
      </SmoothReveal>
    </HomeContent>
  </div>;
}
