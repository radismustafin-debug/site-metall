import React from "react";
import { Navigate } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Seo from "@/components/site/Seo";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import { faqLd, breadcrumbLd } from "@/lib/seo";
import { SERVICES } from "@/data/services";
import { SectionHeader, IconGrid, CtaBanner, FaqBlock, ContentSections } from "@/components/site/sections/Shared";
import { TrustBadges, Production, FinalCta } from "@/components/site/sections/HomeSections";
import { useLeadModal } from "@/components/site/LeadModal";

// Шаблон сервисной страницы. Контент — src/data/services.js; секции
// «бейджи» и «производство» включаются флагами в данных страницы.
export default function ServicePage({ slug }) {
  const { openLead } = useLeadModal();
  const data = SERVICES[slug];
  if (!data) return <Navigate to="/" replace />;

  const path = `/${slug}/`;
  const crumbs = [
    { title: "Главная", path: "/" },
    { title: data.menuTitle, path },
  ];

  return (
    <>
      <Seo
        title={data.seo.title}
        description={data.seo.description}
        path={path}
        jsonLd={[breadcrumbLd(crumbs), faqLd(data.faq)]}
      />

      <section className="bg-primary text-white">
        <div className="container-site py-10 md:py-16">
          <Breadcrumbs items={crumbs} />
          <div className="mt-6 max-w-3xl">
            <h1 className="font-heading font-extrabold text-3xl md:text-[42px] leading-tight">{data.h1}</h1>
            <p className="mt-4 text-lg text-white/80">{data.intro}</p>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2.5">
              {data.heroBullets.map((b, i) => (
                <li key={i} className="flex items-center gap-2 text-sm font-medium text-white/90">
                  <CheckCircle2 className="w-5 h-5 text-accent shrink-0" /> {b}
                </li>
              ))}
            </ul>
            <Button
              onClick={() => openLead({ source: `service_hero_${slug}` })}
              className="mt-8 cta-btn h-12 px-7 text-base"
              data-testid="service-cta"
            >
              Получить консультацию
            </Button>
          </div>
        </div>
      </section>

      {data.showTrustBadges && <TrustBadges />}

      <section className="section bg-background">
        <div className="container-site">
          <IconGrid items={data.features} columns={3} />
        </div>
      </section>

      {data.showProduction && <Production />}

      <section className="section bg-secondary/60">
        <div className="container-site">
          <ContentSections sections={data.sections} />
          <div className="mt-12 max-w-4xl">
            <CtaBanner
              title="Обсудим ваш проект? Консультация инженера — бесплатно"
              buttonLabel="Задать вопрос"
              source={`service_banner_${slug}`}
            />
          </div>
        </div>
      </section>

      <section className="section bg-background">
        <div className="container-site">
          <FaqBlock faq={data.faq} />
        </div>
      </section>

      <FinalCta source={`service_final_${slug}`} />
    </>
  );
}
