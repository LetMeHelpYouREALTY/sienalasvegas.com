/**
 * Homepage FAQ copy — single source for visible FAQSection and FAQPage JSON-LD.
 * Keep question/answer strings identical in both places.
 */
export type HomepageFaq = {
  question: string;
  answer: string;
};

export const homepageFaqs: HomepageFaq[] = [
  {
    question: "What areas do you serve?",
    answer:
      "We specialize in Siena and Las Vegas 55+ communities—including Siena (10525 Siena Monte Avenue), Sun City Summerlin, Del Webb Lake Las Vegas, Heritage at Stonebridge, and other active-adult neighborhoods. Dr. Jan also serves Summerlin, Henderson, and the greater Las Vegas area.",
  },
  {
    question: "How long does the home buying process take?",
    answer:
      "Typically, the home buying process takes 30-45 days from offer acceptance to closing. However, this can vary based on financing, inspections, and other factors. We'll guide you through each step to ensure a smooth transaction.",
  },
  {
    question: "Do you help with home valuations?",
    answer:
      "Yes! We provide free, no-obligation home valuations using current market data and comparable sales. This helps you understand your home's value whether you're considering selling or just curious about your investment.",
  },
  {
    question: "What makes you different from other real estate agents?",
    answer:
      "Licensed since 2008 with deep experience in Las Vegas, we combine hyper-local Siena and 55+ community expertise with personalized service and the Berkshire Hathaway HomeServices Nevada Properties network.",
  },
  {
    question: "Can you help with investment properties?",
    answer:
      "Absolutely! We specialize in investment real estate including rental properties, fix-and-flip opportunities, and commercial properties. We'll help you identify profitable opportunities and navigate the investment process.",
  },
  {
    question: "What are your fees?",
    answer:
      "Commissions are not set by law and are fully negotiable. Buyers agree to a fee in writing before touring, and sellers often pay some or all of it. Sellers get a clear listing fee up front. Contact us for a personalized consultation to discuss your specific situation.",
  },
];

export function getHomepageFaqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: homepageFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
