import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import RealScoutListings from "@/components/realscout/RealScoutListingsDynamic";
import Link from "next/link";
import { TrendingUp, Home, Calendar, DollarSign, BarChart, Phone } from "lucide-react";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Las Vegas Real Estate Market Report: October 2026 Data | Dr. Jan Duffy, REALTOR®",
  description:
    "October 2026 Las Vegas REALTORS® data: $475,000 median single-family price, 8,112 homes without offers, nearly 6 months of supply. Analysis by Dr. Jan Duffy.",
  path: "/market-report",
  keywords: [
    "Las Vegas real estate market",
    "Las Vegas home prices 2026",
    "Henderson real estate market",
    "Nevada housing market",
    "Berkshire Hathaway market report",
  ],
});

// Report Schema
const reportSchema = {
  "@context": "https://schema.org",
  "@type": "Report",
  name: "Las Vegas Real Estate Market Report - October 2026 Data",
  author: {
    "@type": "RealEstateAgent",
    name: "Dr. Jan Duffy",
    worksFor: "Berkshire Hathaway HomeServices Nevada Properties",
  },
  datePublished: "2026-01-23",
  dateModified: "2026-12-01",
  citation: "Las Vegas REALTORS® housing statistics for October 2026, released November 6, 2026",
  about: {
    "@type": "Place",
    name: "Las Vegas, Nevada",
  },
};

export default function MarketReportPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(reportSchema) }}
      />
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Hero Section */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <div className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Las Vegas Market Intelligence
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              Las Vegas Real Estate Market Report
            </h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Las Vegas real estate market report: median prices, inventory, sales pace, and year-over-year trends for the Las Vegas Valley, based on Las Vegas REALTORS® data for October 2026. Dr. Jan Duffy explains what it means for your move. Call (702) 500-1942.
            </p>
          </div>

          {/* RealScout Widget - lead generator below hero, above the fold */}
          <RealScoutListings />

          {/* Key Stats Overview */}
          <section className="mb-16 bg-slate-900 text-white rounded-2xl p-8 md:p-12 max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold mb-8 text-center">
              Las Vegas Market Snapshot | October 2026
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-blue-400 mb-2">$475,000</div>
                <div className="text-slate-300 text-sm">Median Single-Family Price</div>
                <div className="flex items-center justify-center mt-1 text-slate-400 text-sm">
                  <TrendingUp className="h-4 w-4 mr-1" />
                  +0.1% vs. Oct 2025
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-blue-400 mb-2">50.5%</div>
                <div className="text-slate-300 text-sm">Sold Within 30 Days</div>
                <div className="flex items-center justify-center mt-1 text-slate-400 text-sm">
                  <Calendar className="h-4 w-4 mr-1" />
                  Single-family homes
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-blue-400 mb-2">8,112</div>
                <div className="text-slate-300 text-sm">Homes Without Offers</div>
                <div className="flex items-center justify-center mt-1 text-yellow-400 text-sm">
                  +7.6% vs. Oct 2025
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-blue-400 mb-2">~6</div>
                <div className="text-slate-300 text-sm">Months of Supply</div>
                <div className="flex items-center justify-center mt-1 text-slate-400 text-sm">
                  Up from 4.5+ a year ago
                </div>
              </div>
            </div>
            <p className="mt-8 text-center text-slate-400 text-xs max-w-3xl mx-auto">
              Source: Las Vegas REALTORS® (LVR) housing statistics for October 2026, released Nov. 6,
              2026. Single-family figures unless noted. LVR&apos;s MLS data does not include most new homes
              sold directly by builders or homes sold by owners.
            </p>
          </section>

          {/* Area Breakdown */}
          <section className="mb-16 max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              Market Data by Area
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              Las Vegas REALTORS® reports valley-wide figures, not neighborhood medians. Dr. Jan pulls
              live MLS comps—active, pending, and recently sold—for the exact area you&apos;re considering.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {["Siena (55+)", "Summerlin", "Henderson", "North Las Vegas", "Southern Highlands", "Luxury ($1M+)"].map(
                (area) => (
                  <Link
                    key={area}
                    href="/contact"
                    className="block bg-white border border-slate-200 rounded-lg p-6 hover:shadow-lg hover:border-blue-300 transition"
                  >
                    <h3 className="font-bold text-lg text-slate-900 mb-2">{area}</h3>
                    <p className="text-slate-600 text-sm mb-4">Active, pending, and sold comps from the MLS</p>
                    <span className="text-blue-600 font-semibold text-sm">Request {area} comps →</span>
                  </Link>
                ),
              )}
            </div>
          </section>

          {/* Expert Analysis */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              What the October Numbers Mean
            </h2>
            <div className="bg-slate-50 rounded-lg p-8 space-y-4 text-slate-700">
              <p>
                <strong>Prices held steady.</strong> The October median of $475,000 was up 0.1% from a
                year earlier and below the $490,000 record set in May and June 2026.
              </p>
              <p>
                <strong>Supply is rising.</strong> Las Vegas REALTORS® reported nearly a six-month supply
                at October&apos;s sales pace, up from just over four and a half months a year earlier.
              </p>
              <p>
                <strong>Rates are the swing factor.</strong> Single-family sales fell 11.9% year over year,
                and LVR attributes the slowdown to higher mortgage rates. Well-priced homes still move:
                half of single-family homes sold within 30 days.
              </p>
            </div>

            <div className="mt-8 grid md:grid-cols-2 gap-6">
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-4 flex items-center">
                  <Home className="h-5 w-5 text-blue-600 mr-2" />
                  For Buyers
                </h3>
                <ul className="space-y-2 text-slate-600">
                  <li>• 8,112 single-family homes without offers, up 7.6% in a year</li>
                  <li>• Nearly six months of supply means more room to negotiate</li>
                  <li>• Builders often advertise incentives—compare current offers</li>
                  <li>• A current rate quote shows what you can afford today</li>
                </ul>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-4 flex items-center">
                  <DollarSign className="h-5 w-5 text-green-600 mr-2" />
                  For Sellers
                </h3>
                <ul className="space-y-2 text-slate-600">
                  <li>• Median price held at $475,000 (+0.1% year over year)</li>
                  <li>• Half of single-family homes sold within 30 days</li>
                  <li>• More competing listings make pricing to recent comps crucial</li>
                  <li>• Presentation decides which listings buyers tour first</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Market Trends */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Key Market Trends to Watch
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-blue-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <TrendingUp className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="font-bold text-lg mb-2">California Migration</h3>
                <p className="text-slate-600 text-sm">
                  California buyers continue to look at Las Vegas for lower prices and no state
                  income tax.
                </p>
              </div>
              <div className="text-center">
                <div className="bg-blue-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Home className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="font-bold text-lg mb-2">New Construction</h3>
                <p className="text-slate-600 text-sm">
                  Many builders advertise incentives such as rate buydowns and closing-cost credits.
                  Terms change often, so compare current offers and register your agent on the first visit.
                </p>
              </div>
              <div className="text-center">
                <div className="bg-blue-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <BarChart className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="font-bold text-lg mb-2">Mortgage Rates</h3>
                <p className="text-slate-600 text-sm">
                  LVR points to higher mortgage rates for October&apos;s 11.9% drop in single-family sales.
                  Small rate moves change buying power, so get a current quote before you shop.
                </p>
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Market Questions We're Hearing
            </h2>
            <div className="space-y-4">
              {[
                {
                  q: "Is now a good time to buy in Las Vegas?",
                  a: "Buyers have more choice than a year ago: 8,112 single-family homes were listed without offers at the end of October 2026 (up 7.6%), and supply is near six months. The right timing still depends on your rate, budget, and how long you plan to stay.",
                },
                {
                  q: "Should I wait for prices to drop?",
                  a: "Prices have been flat, not falling: the October 2026 median was $475,000, up 0.1% from a year earlier and below the $490,000 record set in May and June. No one can time the market, so compare today's monthly payment with your plans and get current comps for the homes you like.",
                },
                {
                  q: "Is this a buyer's or seller's market?",
                  a: "It's close to balanced. Las Vegas REALTORS® reports nearly a six-month supply at October's sales pace, up from just over four and a half months a year earlier. Well-priced homes still sell—about half of single-family homes sold within 30 days—while overpriced listings sit.",
                },
                {
                  q: "What's happening with interest rates?",
                  a: "Las Vegas REALTORS® cites higher mortgage rates as the main reason sales slowed in October 2026. Rates change daily, so get a current quote from a lender and ask builders about rate buydowns on new construction.",
                },
              ].map((faq, index) => (
                <div key={index} className="bg-slate-50 rounded-lg p-6">
                  <h3 className="font-bold text-slate-900 mb-2">{faq.q}</h3>
                  <p className="text-slate-600">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* CTA */}
          <section className="text-center bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Get Personalized Market Insights
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Want to know what these numbers mean for your specific neighborhood or situation? Dr.
              Jan Duffy provides free market consultations.
            </p>
            <a
              href="tel:+17025001942"
              className="inline-flex items-center bg-white text-blue-600 px-8 py-4 rounded-md font-bold text-lg hover:bg-blue-50 transition-colors"
            >
              <Phone className="h-5 w-5 mr-2" />
              Call (702) 500-1942
            </a>
            <p className="mt-4 text-blue-200 text-sm">
              Dr. Jan Duffy, REALTOR® | Licensed Since 2008
            </p>
          </section>
        </div>

        {/* Last Updated */}
        <div className="text-center text-sm text-slate-500 mt-8">
          Last Updated: December 2026 · Data: Las Vegas REALTORS®, October 2026
        </div>
      </main>
      <Footer />
    </>
  );
}
