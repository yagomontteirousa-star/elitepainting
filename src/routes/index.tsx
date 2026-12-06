import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Services } from "@/components/site/Services";
import { Gallery } from "@/components/site/Gallery";
import { BeforeAfter } from "@/components/site/BeforeAfter";
import { Process } from "@/components/site/Process";
import { Reviews } from "@/components/site/Reviews";
import { ContactSection } from "@/components/site/ContactSection";
import { Footer } from "@/components/site/Footer";
import { StickyMobileCTA } from "@/components/site/StickyMobileCTA";
import { useScrollReveal } from "@/components/site/Reveal";
import { BUSINESS } from "@/lib/business";

const TITLE = "Elite Carpentry & Painting | Massachusetts";
const DESCRIPTION =
  "Interior and exterior painting, decks, bathroom and kitchen remodels, and finish carpentry across Greater Boston, the North Shore, and the South Shore.";
const CANONICAL = "https://elitepainting-gilt.vercel.app/";
// TODO: switch back to https://www.elitecarpentryandpainting.com/ (also robots.txt, sitemap.xml) once the domain points to Vercel.
const SOCIAL_IMAGE = `${CANONICAL}og-elite.jpg`;

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: CANONICAL },
      { property: "og:locale", content: "en_US" },
      { property: "og:image", content: SOCIAL_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content: "Elite Carpentry and Painting logo",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: SOCIAL_IMAGE },
    ],
    links: [{ rel: "canonical", href: CANONICAL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HomeAndConstructionBusiness",
          "@id": "https://elitepainting-gilt.vercel.app/#business",
          name: BUSINESS.name,
          description: DESCRIPTION,
          telephone: "+1-781-866-1372",
          email: BUSINESS.email,
          url: CANONICAL,
          logo: `${CANONICAL}media/elite-carpentry-painting-logo.webp`,
          image: SOCIAL_IMAGE,
          areaServed: [
            { "@type": "AdministrativeArea", name: "Greater Boston, Massachusetts" },
            { "@type": "AdministrativeArea", name: "North Shore, Massachusetts" },
            { "@type": "AdministrativeArea", name: "South Shore, Massachusetts" },
          ],
          address: {
            "@type": "PostalAddress",
            addressRegion: "MA",
            addressCountry: "US",
          },
          openingHoursSpecification: [
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
              opens: "08:00",
              closes: "18:00",
            },
          ],
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: BUSINESS.googleRating,
            reviewCount: BUSINESS.googleReviewCount,
            bestRating: "5",
          },
          sameAs: [BUSINESS.instagram, BUSINESS.facebook, BUSINESS.google],
          knowsAbout: [
            "Interior painting",
            "Exterior painting",
            "Finish carpentry",
            "Deck building",
            "Bathroom remodeling",
            "Kitchen remodeling",
          ],
        }),
      },
    ],
  }),
});

function Index() {
  useScrollReveal();
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Gallery />
        <BeforeAfter />
        <Process />
        <Reviews />
        <ContactSection />
      </main>
      <Footer />
      <StickyMobileCTA />
    </>
  );
}
