import { Inter, Space_Grotesk } from "next/font/google";
import Script from "next/script";

import WebVitalsReporter from "@/components/WebVitalsReporter";
import ParticleField from "@/components/ParticleField";
import "./globals.css";
import { buildMetadata, organizationJsonLd, websiteJsonLd } from "@/lib/seo";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
  fallback: ['system-ui', 'arial'],
});

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-grotesk",
  display: "swap",
  preload: true,
  fallback: ['system-ui', 'arial'],
});

export const viewport = {
  width: "device-width",
  initialScale: 1,

  themeColor: "#03040b",
};

export const metadata = buildMetadata({
  keywords: [
    // Primary Core Services
    "AI development company Coimbatore",
    "custom software development Tiruppur",
    "best web development agency Tamil Nadu",
    "mobile app development company India",
    "machine learning solutions Chennai",
    
    // Specialized Tech Keywords
    "SaaS application development India",
    "chatbot development company Tiruppur",
    "React and Nextjs developers Tamil Nadu",
    "ERP and CRM software solutions Coimbatore",
    "cloud migration services India",
    
    // Business Focus (B2B)
    "MSME software automation India",
    "startup MVP development agency Tamil Nadu",
    "enterprise digital transformation Erode",
    "affordable tech partner for startups",
    "business workflow automation Coimbatore",
    
    // E-commerce & Web
    "ecommerce website developers Tiruppur",
    "UI UX design agency Tamil Nadu",
    "SEO and digital marketing company Coimbatore",
    
    // Local / Intent-based (Near Me)
    "IT company near me Tiruppur",
    "top software company in Coimbatore",
    "best AI startups in Tamil Nadu",
    "freelance web developers Coimbatore",
    "software engineers for hire India",
    
    // Internships & Training (Online & Paid)
    "online internships in Tamil Nadu",
    "paid online internships for engineering students",
    "software development internship Coimbatore",
    "AI and machine learning internships Tiruppur",
    "remote IT internships Tamil Nadu",
    "premium tech internships India",
    "React Nextjs online training internship",
    "student project internships Erode"
  ]
});

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${grotesk.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col overflow-x-hidden w-full max-w-[100vw]">

        <ParticleField />
        <WebVitalsReporter />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        
        {/* Google Analytics - Lazy-loaded after page load to keep TBT near 0 */}
        {process.env.NEXT_PUBLIC_GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
              strategy="lazyOnload"
            />
            <Script id="google-analytics" strategy="lazyOnload">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}', {
                  page_path: window.location.pathname,
                });
              `}
            </Script>
          </>
        )}

        {children}
      </body>
    </html>
  );
}
