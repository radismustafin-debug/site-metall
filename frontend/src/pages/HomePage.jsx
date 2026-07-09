import React from "react";
import { Link } from "react-router-dom";
import { Calculator, FileText, Gift } from "lucide-react";
import { Button } from "@/components/ui/button";
import Seo from "@/components/site/Seo";
import { getIcon } from "@/lib/icons";
import { COMPANY, HERO, WHY_WELDED } from "@/data/company";
import { SHARED } from "@/data/shared";
import { PROJECTS } from "@/data/projects";
import { organizationLd, localBusinessLd, faqLd } from "@/lib/seo";
import { useLeadModal } from "@/components/site/LeadModal";
import { SectionHeader, IconGrid, FaqBlock, SeoTextBlock } from "@/components/site/sections/Shared";
import {
  TrustBadges,
  BuildTypes,
  Stages,
  Production,
  PriceTable,
  Comparison,
  Reviews,
  FinalCta,
} from "@/components/site/sections/HomeSections";
import Portfolio from "@/components/site/sections/Portfolio";

export default function HomePage() {
  const { openLead } = useLeadModal();

  return (
    <>
      <Seo
        title={`Каркасные здания из сварных металлоконструкций под ключ — от 30 дней | ${COMPANY.name}`}
        description="Проектирование, изготовление и монтаж каркасных зданий из сварных металлоконструкций под ключ. Собственное производство, гарантия до 25 лет, работаем по всей России. Расчёт стоимости за 2 часа."
        path="/"
        jsonLd={[organizationLd(), localBusinessLd(), faqLd(SHARED.faq)]}
      />

      {/* Hero */}
      <section className="relative bg-primary text-white overflow-hidden">
        <img
          src="/img/hero-building.svg"
          alt="Каркас здания из сварных металлоконструкций"
          className="absolute inset-0 w-full h-full object-cover"
          fetchpriority="high"
        />
        <div className="hero-overlay absolute inset-0" aria-hidden="true" />
        <div className="container-site relative py-16 md:py-24 lg:py-28">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/15 border border-accent/40 text-accent text-xs font-semibold mb-6 animate-fade-in">
              <Gift className="w-3.5 h-3.5" /> {HERO.urgency}
            </span>
            <h1 className="font-heading font-extrabold text-3xl md:text-5xl leading-tight animate-slide-up">
              {HERO.h1}
            </h1>
            <p className="mt-4 text-lg md:text-xl text-white/80 animate-slide-up stagger-1">{HERO.subtitle}</p>

            <ul className="mt-7 space-y-3 animate-slide-up stagger-2">
              {HERO.usps.map((usp, i) => {
                const Icon = getIcon(usp.icon);
                return (
                  <li key={i} className="flex items-center gap-3 text-white/90">
                    <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-accent/15 shrink-0">
                      <Icon className="w-5 h-5 text-accent" />
                    </span>
                    <span className="font-medium">{usp.text}</span>
                  </li>
                );
              })}
            </ul>

            <div className="mt-9 flex flex-col sm:flex-row gap-3.5 animate-slide-up stagger-3">
              <Button
                onClick={() => openLead({ source: "hero_calc", title: "Рассчитать стоимость здания" })}
                className="cta-btn h-14 px-8 text-lg"
                data-testid="hero-calc-btn"
              >
                <Calculator className="w-5 h-5 mr-2" /> Рассчитать стоимость
              </Button>
              <Button
                onClick={() =>
                  openLead({
                    source: "hero_kp",
                    title: "Получить КП за 1 день",
                    subtitle: "Пришлём коммерческое предложение с ценой, сроками и комплектацией в течение рабочего дня.",
                    submitLabel: "Получить КП",
                  })
                }
                variant="outline"
                className="h-14 px-8 text-lg bg-white/5 border-white/30 text-white hover:bg-white/15 hover:text-white font-semibold"
                data-testid="hero-kp-btn"
              >
                <FileText className="w-5 h-5 mr-2" /> Получить КП за 1 день
              </Button>
            </div>
            <p className="mt-4 text-sm text-white/50">
              Или воспользуйтесь{" "}
              <Link to="/raschet-stoimosti/" className="underline underline-offset-2 hover:text-accent transition-colors">
                онлайн-калькулятором стоимости
              </Link>
            </p>
          </div>
        </div>
      </section>

      <TrustBadges />
      <BuildTypes />

      {/* Почему сварные металлоконструкции */}
      <section className="section bg-secondary/60">
        <div className="container-site">
          <SectionHeader
            title="Почему сварные металлоконструкции"
            subtitle="Технология для тех, кому нужны большие пролёты, серьёзные нагрузки и здание на десятилетия."
          />
          <div className="mt-10">
            <IconGrid items={WHY_WELDED} columns={3} />
          </div>
        </div>
      </section>

      <Stages />
      <Production />
      <Portfolio projects={PROJECTS} />
      <PriceTable />
      <Comparison comparison={SHARED.comparison} />

      {/* Технология */}
      <section className="section bg-secondary/60">
        <div className="container-site">
          <SeoTextBlock blocks={[SHARED.technology]} />
        </div>
      </section>

      <Reviews reviews={SHARED.reviews} />

      <section className="section bg-background">
        <div className="container-site">
          <FaqBlock faq={SHARED.faq} title="Частые вопросы о строительстве из металлоконструкций" />
        </div>
      </section>

      <FinalCta />
    </>
  );
}
