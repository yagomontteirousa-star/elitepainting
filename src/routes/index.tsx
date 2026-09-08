import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { TrustBar } from "@/components/site/TrustBar";
import { Services } from "@/components/site/Services";
import { Gallery } from "@/components/site/Gallery";
import { WhyElite } from "@/components/site/WhyElite";
import { Reviews } from "@/components/site/Reviews";
import { ContactSection } from "@/components/site/ContactSection";
import { Footer } from "@/components/site/Footer";
import { StickyMobileCTA } from "@/components/site/StickyMobileCTA";
import { BUSINESS } from "@/lib/business";

const TITLE = "Elite Carpentry & Painting | Massachusetts";
const DESCRIPTION =
  "Premium interior and exterior painting, finish carpentry, wood finishing, and repairs across Greater Boston, the North Shore, and the South Shore.";
const CANONICAL = "https://www.elitecarpentryandpainting.com/";
const SOCIAL_IMAGE = `${CANONICAL}media/project-multifamily-exterior.webp`;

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
      { property: "og:image:width", content: "1080" },
      { property: "og:image:height", content: "820" },
      {
        property: "og:image:alt",
        content: "Completed exterior painting project by Elite Carpentry and Painting",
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
          "@id": "https://www.elitecarpentryandpainting.com/#business",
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
            "Wood finishing",
            "Finish carpentry",
            "Drywall repair",
            "Surface preparation",
          ],
        }),
      },
    ],
  }),
});

function Index() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <Gallery />
        <Services />
        <WhyElite />
        <Reviews />
        <ContactSection />
      </main>
      <Footer />
      <StickyMobileCTA />
    </>
  );
}
