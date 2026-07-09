import React from "react";
import Seo from "@/components/site/Seo";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import { breadcrumbLd } from "@/lib/seo";

// Юридические страницы: doc = { title, sections: [{ title, paragraphs }] }
export default function LegalPage({ doc, path }) {
  const crumbs = [
    { title: "Главная", path: "/" },
    { title: doc.title, path },
  ];

  return (
    <>
      <Seo
        title={`${doc.title} | СтальКаркас`}
        description={`${doc.title} сайта компании СтальКаркас.`}
        path={path}
        jsonLd={[breadcrumbLd(crumbs)]}
      />
      <section className="bg-primary text-white">
        <div className="container-site py-10 md:py-12">
          <Breadcrumbs items={crumbs} />
          <h1 className="mt-5 font-heading font-extrabold text-2xl md:text-4xl max-w-4xl">{doc.title}</h1>
        </div>
      </section>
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
