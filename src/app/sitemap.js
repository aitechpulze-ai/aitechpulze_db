import { SITE } from "@/lib/seo";
import { services } from "@/content/services";
import { work } from "@/content/work";
import { blogPosts } from "@/content/blog/index";
import { business, tracks } from "@/content/offers";

// Real per-page lastmod dates — update when content changes
const STATIC_PAGES = [
  { path: "/",                                          priority: 1.0, changeFreq: "daily",   lastmod: "2025-07-10" },
  { path: "/services",                                  priority: 0.9, changeFreq: "weekly",  lastmod: "2025-07-01" },
  { path: "/industries",                                priority: 0.9, changeFreq: "weekly",  lastmod: "2025-07-01" },
  { path: "/work",                                      priority: 0.8, changeFreq: "weekly",  lastmod: "2025-07-05" },
  { path: "/about",                                     priority: 0.8, changeFreq: "monthly", lastmod: "2025-06-15" },
  { path: "/pricing",                                   priority: 0.9, changeFreq: "monthly", lastmod: "2025-07-08" },
  { path: "/blog",                                      priority: 0.7, changeFreq: "daily",   lastmod: "2025-07-10" },
  { path: "/contact",                                   priority: 0.7, changeFreq: "yearly",  lastmod: "2025-05-01" },
  { path: "/get-quote",                                 priority: 0.9, changeFreq: "yearly",  lastmod: "2025-07-08" },
  { path: "/academy",                                   priority: 0.7, changeFreq: "monthly", lastmod: "2025-07-01" },
  { path: "/academy/internships",                       priority: 0.9, changeFreq: "monthly", lastmod: "2025-07-08" },
  { path: "/academy/projects",                          priority: 0.6, changeFreq: "monthly", lastmod: "2025-06-01" },
  { path: "/academy/careers",                           priority: 0.6, changeFreq: "monthly", lastmod: "2025-07-08" },
  { path: "/verify",                                    priority: 0.8, changeFreq: "monthly", lastmod: "2025-06-01" },
  { path: "/privacy-policy",                            priority: 0.3, changeFreq: "yearly",  lastmod: "2025-05-01" },
  { path: "/terms",                                     priority: 0.3, changeFreq: "yearly",  lastmod: "2025-05-01" },
  { path: "/refund-policy",                             priority: 0.3, changeFreq: "yearly",  lastmod: "2025-07-05" },
  // SEO landing pages
  { path: "/ecommerce-website-development-tamil-nadu",  priority: 0.8, changeFreq: "monthly", lastmod: "2025-07-10" },
];

// business offer pages from offers.js (includes /web-development-company-tiruppur etc.)
const BUSINESS_PAGES = business.map(item => ({
  path: item.path,
  priority: 0.8,
  changeFreq: "monthly",
  lastmod: "2025-07-01",
}));

// internship domain pages
const INTERNSHIP_PAGES = tracks.map(([slug]) => ({
  path: "/academy/internships/" + slug,
  priority: 0.8,
  changeFreq: "monthly",
  lastmod: "2025-07-08",
}));

export default function sitemap() {
  const statics = [...STATIC_PAGES, ...BUSINESS_PAGES, ...INTERNSHIP_PAGES].map(item => ({
    url: `${SITE.url}${item.path}`,
    lastModified: new Date(item.lastmod),
    changeFrequency: item.changeFreq,
    priority: item.priority,
  }));

  const servicePaths = services.map(s => ({
    url: `${SITE.url}/services/${s.slug}`,
    lastModified: new Date("2025-07-01"),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const workPaths = work.map(w => ({
    url: `${SITE.url}/work/${w.slug}`,
    lastModified: new Date("2025-07-05"),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const blogPaths = blogPosts.map(b => ({
    url: `${SITE.url}/blog/${b.slug}`,
    lastModified: b.updated ? new Date(b.updated) : new Date(b.date),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...statics, ...servicePaths, ...workPaths, ...blogPaths];
}
