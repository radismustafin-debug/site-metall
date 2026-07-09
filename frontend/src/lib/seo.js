import { COMPANY } from "@/data/company";

export function organizationLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: COMPANY.legalName,
    url: COMPANY.siteUrl,
    logo: `${COMPANY.siteUrl}/favicon.svg`,
    telephone: COMPANY.phone,
    email: COMPANY.email,
    address: { "@type": "PostalAddress", streetAddress: COMPANY.address, addressCountry: "RU" },
  };
}

export function localBusinessLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: COMPANY.legalName,
    url: COMPANY.siteUrl,
    telephone: COMPANY.phone,
    email: COMPANY.email,
    address: { "@type": "PostalAddress", streetAddress: COMPANY.address, addressCountry: "RU" },
    openingHours: "Mo-Fr 08:00-19:00",
    priceRange: "₽₽",
  };
}

export function faqLd(faq) {
  if (!faq || !faq.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function breadcrumbLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.title,
      item: COMPANY.siteUrl + item.path,
    })),
  };
}

export function productLd({ name, description, priceFrom, path }) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    description,
    brand: { "@type": "Brand", name: COMPANY.name },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "RUB",
      lowPrice: priceFrom,
      url: COMPANY.siteUrl + path,
    },
  };
}

export function articleLd(post) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { "@type": "Organization", name: COMPANY.legalName },
    publisher: { "@type": "Organization", name: COMPANY.legalName, url: COMPANY.siteUrl },
  };
}
