import Navbar from "@/components/layouts/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import RealScoutListings from "@/components/realscout/RealScoutListingsDynamic";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import ReviewsSection from "@/components/sections/ReviewsSection";
import FAQSection from "@/components/sections/FAQSection";
import CTASection from "@/components/sections/CTASection";
import Footer from "@/components/layouts/Footer";
import Link from "next/link";
import type { Metadata } from "next";
import { Home as HomeIcon, TrendingUp, Shield, Users, Phone } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { buildPageMetadata } from "@/lib/metadata";
import { generateImageGallerySchema } from "@/lib/schema";
import { getHomepageFaqSchema } from "@/lib/homepage-faqs";

export const metadata: Metadata = buildPageMetadata({
  title: `${siteConfig.name} Real Estate | 55+ Community | Dr. Jan Duffy, REALTOR®`,
  description: siteConfig.description,
  path: "/",
  keywords: [
    "Siena Las Vegas",
    "Siena real estate",
    "55+ community Las Vegas",
    "Siena golf course",
    "Dr. Jan Duffy Siena",
    "homes for sale Siena",
  ],
});

// Organization Schema (Siena NAP per GBP)
// Shares "@id" with the site-wide RealEstateAgent schema in app/layout.tsx
// so Google's structured-data parser merges both into one entity instead of
// ambiguous duplicate agents. No Review markup on this page: Google doesn't
// show review stars for a business's reviews of itself on its own site.
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  "@id": `${siteConfig.url}#organization`,
  name: "Dr. Jan Duffy - Berkshire Hathaway HomeServices Nevada Properties",
  url: siteConfig.url,
  telephone: "+17025001942",
  address: {
    "@type": "PostalAddress",
    streetAddress: "10525 Siena Monte Avenue",
    addressLocality: "Las Vegas",
    addressRegion: "NV",
    postalCode: "89135",
  },
  image: [
    `${siteConfig.url}/Image/siena-las-vegas-55-plus-golf-community-social-share.jpg`,
    `${siteConfig.url}/Image/summerlin-las-vegas-luxury-desert-home-sunset.jpg`,
    `${siteConfig.url}/Image/henderson-nevada-southwestern-family-home.jpg`,
    `${siteConfig.url}/Image/green-valley-henderson-luxury-estate-pool-twilight.jpg`,
  ],
};

// ImageGallery Schema for the homepage hero carousel (GEO/AEO: gives answer
// engines a structured, captioned description of each hero image). The
// branded social-share card leads the gallery and is marked as the page's
// representative image, matching the og:image/twitter:image used for link
// previews — so crawlers and answer engines associate the same canonical
// image with this page across Search, social, and structured data.
const heroImageGallerySchema = generateImageGallerySchema({
  name: "Siena Las Vegas — 55+ Golf Course Community Photography",
  url: "/",
  images: [
    {
      url: "/Image/siena-las-vegas-55-plus-golf-community-social-share.jpg",
      caption: "Siena Las Vegas 55+ golf course community — Dr. Jan Duffy, REALTOR®",
      description:
        "Branded social-share card for Siena Las Vegas, a guard-gated 55+ golf course community, featuring a desert home at sunset with mountain views, Dr. Jan Duffy's name, and (702) 500-1942 contact information.",
      width: 1536,
      height: 1024,
      representativeOfPage: true,
    },
    {
      url: "/Image/summerlin-las-vegas-luxury-desert-home-sunset.jpg",
      caption: "Single-story contemporary desert home at sunset",
      description:
        "Single-story contemporary desert home with a stone entry, palm trees, xeriscape landscaping, and mountain views at sunset.",
      width: 1536,
      height: 1024,
    },
    {
      url: "/Image/henderson-nevada-southwestern-family-home.jpg",
      caption: "Single-story stucco home with a tile roof",
      description:
        "Single-story stucco home with a tile roof, desert landscaping, and a mountain backdrop under a clear blue sky.",
      width: 1536,
      height: 1024,
    },
    {
      url: "/Image/green-valley-henderson-luxury-estate-pool-twilight.jpg",
      caption: "Two-story home with a pool and spa at twilight",
      description:
        "Two-story home with a backyard swimming pool, spa, and palm trees at twilight.",
      width: 1536,
      height: 1024,
    },
  ],
});

// FAQPage JSON-LD — must match visible FAQSection text (lib/homepage-faqs.ts)
const faqSchema = getHomepageFaqSchema();

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(heroImageGallerySchema) }}
      />
      <Navbar />
      <main>
        <HeroSection />

        {/* RealScout Widget - lead generator below hero, above the fold */}
        <RealScoutListings />

        {/* Berkshire Hathaway Value Proposition Section */}
        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center mb-12">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
                Why Choose Dr. Jan Duffy?
              </h2>
              <p className="text-lg text-slate-700 leading-relaxed">
                When you work with Dr. Jan Duffy, a REALTOR® licensed since 2008 · 35 years in Las Vegas, you get a name synonymous with trust and ethical standards.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
              <div className="text-center p-6">
                <div className="bg-blue-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Shield className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="font-bold text-lg mb-2">Trusted Experience</h3>
                <p className="text-slate-600 text-sm">
                  Licensed since 2008 · 35 years in Las Vegas—trusted, ethical guidance
                </p>
              </div>
              <div className="text-center p-6">
                <div className="bg-blue-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Users className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="font-bold text-lg mb-2">Global Network</h3>
                <p className="text-slate-600 text-sm">
                  50,000+ agents worldwide for seamless referrals and relocations
                </p>
              </div>
              <div className="text-center p-6">
                <div className="bg-blue-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <TrendingUp className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="font-bold text-lg mb-2">Market Expertise</h3>
                <p className="text-slate-600 text-sm">
                  Licensed since 2008 · 35 years in Las Vegas, focused on Siena and 55+ communities
                </p>
              </div>
              <div className="text-center p-6">
                <div className="bg-blue-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <HomeIcon className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="font-bold text-lg mb-2">Full Service</h3>
                <p className="text-slate-600 text-sm">
                  Buying, selling, investment, and relocation help for Siena and Southern Nevada
                </p>
              </div>
            </div>

            {/* Expert Quote */}
            <div className="max-w-3xl mx-auto mt-12 bg-slate-50 rounded-lg p-8">
              <blockquote className="text-lg text-slate-700 italic mb-4">
                "When clients ask why they should choose an experienced REALTOR®, I
                tell them: you're not just getting me—you're getting a global network of 50,000
                agents, world-class marketing, and a name that's synonymous with trust."
              </blockquote>
              <cite className="text-slate-900 font-semibold">
                — Dr. Jan Duffy, REALTOR®
              </cite>
            </div>
          </div>
        </section>

        {/* Market Stats Section */}
        <section className="py-16 bg-slate-900 text-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Las Vegas Real Estate Market | October 2026
              </h2>
              <p className="text-slate-300">
                Las Vegas REALTORS® MLS statistics, released Nov. 6, 2026
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-blue-400 mb-2">$475K</div>
                <div className="text-slate-300 text-sm">Median Single-Family Price</div>
                <div className="text-slate-400 text-sm">+0.1% vs. Oct 2025</div>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-blue-400 mb-2">50.5%</div>
                <div className="text-slate-300 text-sm">Sold Within 30 Days</div>
                <div className="text-slate-400 text-sm">Single-family homes</div>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-blue-400 mb-2">8,112</div>
                <div className="text-slate-300 text-sm">Homes Without Offers</div>
                <div className="text-slate-400 text-sm">+7.6% vs. Oct 2025</div>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-blue-400 mb-2">~6</div>
                <div className="text-slate-300 text-sm">Months of Supply</div>
                <div className="text-slate-400 text-sm">Up from 4.5+ a year ago</div>
              </div>
            </div>
            <p className="text-center text-slate-400 text-xs mt-6 max-w-3xl mx-auto">
              Source: Las Vegas REALTORS® October 2026 housing statistics. MLS data does not include
              most new homes sold directly by builders. Ask Dr. Jan for current comps on any Siena address.
            </p>
            <div className="text-center mt-8">
              <Link
                href="/market-report"
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md font-semibold transition-colors"
              >
                View Full Market Report
              </Link>
            </div>
          </div>
        </section>

        {/* About Siena Section */}
        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                About Siena
              </h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                A 55+ golf community in Summerlin South, Las Vegas
              </p>
            </div>
            <div className="max-w-3xl mx-auto text-center text-slate-700 space-y-4 text-lg">
              <p>
                The vision for Siena began in 1998. Today Siena has 2,001 single-family homes and
                villas on 667 acres, built around the public 18-hole Siena golf course designed by
                Schmidt-Curley. Siena is age-qualified (55+) and guard-gated. Homeowners share a
                Community Center, a Fitness Center and Siena Golf &amp; Bistro, with the Spring
                Mountain range as a backdrop.
              </p>
              <p>
                Dr. Jan Duffy helps buyers compare Siena homes and villas, and helps current owners
                price and sell.{" "}
                <Link
                  href="/55-plus-communities/siena"
                  className="text-blue-600 hover:text-blue-700 font-semibold"
                >
                  Read the Siena community guide →
                </Link>
              </p>
            </div>
            <div className="text-center mt-8">
              <Link
                href="/neighborhoods"
                className="text-blue-600 hover:text-blue-700 font-semibold"
              >
                View All Neighborhoods →
              </Link>
            </div>
          </div>
        </section>

        <WhyChooseUs />
        <ReviewsSection />
        <FAQSection />

        {/* CTA Section */}
        <section className="py-16 md:py-20 bg-blue-600 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Work with Dr. Jan Duffy?
            </h2>
            <p className="text-xl text-white/95 mb-8 max-w-2xl mx-auto">
              Whether you're buying, selling, or investing in Las Vegas real estate, Dr. Jan Duffy
              is here to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+17025001942"
                className="inline-flex items-center justify-center bg-white text-blue-600 px-8 py-4 rounded-md font-bold text-lg hover:bg-blue-50 transition-colors"
              >
                <Phone className="h-5 w-5 mr-2" />
                Call (702) 500-1942
              </a>
              <Link
                href="/contact"
                className="inline-block bg-blue-700 hover:bg-blue-800 text-white px-8 py-4 rounded-md font-bold text-lg transition-colors"
              >
                Send a Message
              </Link>
            </div>
            <p className="mt-6 text-white/90 text-sm">
              Dr. Jan Duffy | REALTOR® | Licensed since 2008 · 35 years in Las Vegas
            </p>
          </div>
        </section>

        {/* Last Updated */}
        <div className="bg-slate-100 py-4 text-center text-sm text-slate-700">
          Last Updated: December 2026 | Siena Las Vegas Real Estate
        </div>
      </main>
      <Footer />
    </>
  );
}
