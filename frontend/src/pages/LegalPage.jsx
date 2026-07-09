import React from "react";
import { Navigate } from "react-router-dom";
import Seo from "@/components/site/Seo";
import { PageHero } from "@/components/site/sections/Shared";
import { LEGAL } from "@/data/legal";
import { COMPANY } from "@/data/company";
import { breadcrumbLd } from "@/lib/seo";

// Юридические страницы. Документы — src/data/legal.js (privacy | consent | terms)
export default function LegalPage({ docKey, path }) {
  const doc = LEGAL[docKey];
  if (!doc) return <Navigate to="/" replace />;

  const crumbs = [
    { title: "Главная", path: "/" },
    { title: doc.title, path },
  ];

  return (
    <>
      <Seo
        title={`${doc.title} | ${COMPANY.name}`}
        description={`${doc.title} сайта компании ${COMPANY.name}.`}
        path={path}
        jsonLd={[breadcrumbLd(crumbs)]}
      />
      <PageHero crumbs={crumbs} title={doc.title} />
      <section className="section bg-background">
        <div className="container-site">
          <div className="max-w-3xl space-y-8">
            {doc.sections.map((s, i) => (
              <section key={i}>
                <h2 className="font-heading font-bold text-lg md:text-xl mb-3">{s.title}</h2>
                {s.paragraphs.map((p, j) => (
                  <p key={j} className="text-foreground/75 text-[15px] leading-relaxed mb-2.5">
                    {p}
                  </p>
                ))}
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
