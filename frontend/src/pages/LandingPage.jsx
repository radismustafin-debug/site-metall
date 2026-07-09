import React from "react";
import { XCircle, CheckCircle2 } from "lucide-react";
import Seo from "@/components/site/Seo";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import LeadForm from "@/components/site/LeadForm";
import { faqLd, breadcrumbLd, productLd } from "@/lib/seo";
import { SHARED } from "@/data/shared";
import { PROJECTS } from "@/data/projects";
import { SectionHeader, IconGrid, CtaBanner, FaqBlock, SeoTextBlock } from "@/components/site/sections/Shared";
import { Stages, Reviews, FinalCta } from "@/components/site/sections/HomeSections";
import Portfolio from "@/components/site/sections/Portfolio";
import { useLeadModal } from "@/components/site/LeadModal";

// Шаблон посадочной страницы под Яндекс.Директ. data — объект из src/data/landings.js
export default function LandingPage({ slug, data }) {
  const { openLead } = useLeadModal();
  const path = `/${slug}/`;
  const crumbs = [
    { title: "Главная", path: "/" },
    { title: data.menuTitle, path },
  ];
  const relatedProjects = PROJECTS.filter((p) => p.category === slug);
  const priceFrom = (data.priceRows[0]?.price || "").replace(/[^\d]/g, "");

  const stages = data.stages.map((s, i) => ({ ...s, icon: ["SearchCheck", "PencilRuler", "Factory", "Truck", "HardHat", "FileCheck"][i] }));

  return (
    <>
      <Seo
        title={data.seo.title}
        description={data.seo.description}
        path={path}
        jsonLd={[
          breadcrumbLd(crumbs),
          faqLd(data.faq),
          productLd({ name: data.h1, description: data.seo.description, priceFrom, path }),
        ]}
      />

      {/* Hero с формой на первом экране */}
      <section className="relative bg-primary text-white overflow-hidden">
        <img src="/img/hero-building.svg" alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover" />
        <div className="hero-overlay absolute inset-0" aria-hidden="true" />
        <div className="container-site relative py-12 md:py-20">
          <Breadcrumbs items={crumbs.map((c) => ({ ...c, title: c.title })) } />
          <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_400px] items-start">
            <div>
              <h1 className="font-heading font-extrabold text-3xl md:text-[42px] leading-tight animate-slide-up">{data.h1}</h1>
              <p className="mt-4 text-lg text-white/80 max-w-2xl animate-slide-up stagger-1">{data.heroSubtitle}</p>
              <ul className="mt-7 grid sm:grid-cols-2 gap-3 max-w-xl animate-slide-up stagger-2">
                {data.heroBullets.map((b, i) => (
                  <li key={i} className="flex items-center gap-2.5 text-sm font-medium text-white/90">
                    <CheckCircle2 className="w-5 h-5 text-accent shrink-0" /> {b}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl bg-white p-6 shadow-2xl animate-fade-in stagger-2">
              <p className="font-heading font-bold text-lg text-foreground">Рассчитаем стоимость за 2 часа</p>
              <p className="text-sm text-muted-foreground mt-1 mb-4">Без обязательств. КП — за 1 день.</p>
              <LeadForm variant="compact" source={`landing_hero_${slug}`} product={slug} submitLabel="Рассчитать стоимость" />
            </div>
          </div>
        </div>
      </section>

      {/* Проблема → решение */}
      <section className="section bg-background">
        <div className="container-site">
          <SectionHeader title={data.problem.title} />
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="rounded-lg border border-border bg-white p-6">
              <ul className="space-y-3.5">
                {data.problem.items.map((p, i) => (
                  <li key={i} className="flex items-start gap-3 text-[15px] text-foreground/80">
                    <XCircle className="w-5 h-5 text-destructive shrink-0 mt-0.5" /> {p}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-lg bg-primary text-white p-6">
              <h3 className="font-heading font-bold text-xl mb-3">{data.problem.solutionTitle}</h3>
              <p className="text-white/75 leading-relaxed">{data.problem.solution}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Преимущества типа здания */}
      <section className="section bg-secondary/60">
        <div className="container-site">
          <SectionHeader title={`Преимущества решения`} />
          <div className="mt-10">
            <IconGrid items={data.advantages} columns={3} />
          </div>
        </div>
      </section>

      {/* Цены */}
      <section className="section bg-background" id="prices">
        <div className="container-site">
          <SectionHeader title="Цены и сроки" />
          <div className="mt-8 overflow-x-auto rounded-lg border border-border bg-white">
            <table className="w-full text-sm min-w-[600px]">
              <thead>
                <tr className="bg-primary text-white text-left">
                  <th className="px-4 py-3.5 font-semibold">Размер здания</th>
                  <th className="px-4 py-3.5 font-semibold">Площадь</th>
                  <th className="px-4 py-3.5 font-semibold">Цена</th>
                  <th className="px-4 py-3.5 font-semibold">Срок</th>
                  <th className="px-4 py-3.5" />
                </tr>
              </thead>
              <tbody>
                {data.priceRows.map((row, i) => (
                  <tr key={i} className="border-t border-border hover:bg-muted/60 transition-colors">
                    <td className="px-4 py-3 font-medium">{row.size}</td>
                    <td className="px-4 py-3 text-muted-foreground">{row.area}</td>
                    <td className="px-4 py-3 font-heading font-bold text-accent whitespace-nowrap">{row.price}</td>
                    <td className="px-4 py-3">{row.term}</td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => openLead({ source: `landing_price_${slug}`, product: slug })}
                        className="text-accent text-sm font-semibold hover:underline whitespace-nowrap"
                      >
                        Точный расчёт
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-muted-foreground max-w-3xl">{data.priceNote}</p>
          <div className="mt-8">
            <CtaBanner
              title="Пришлём коммерческое предложение с точной ценой за 1 день"
              buttonLabel="Получить КП"
              source={`landing_kp_${slug}`}
              product={slug}
            />
          </div>
        </div>
      </section>

      {/* Технические характеристики */}
      <section className="section bg-secondary/60">
        <div className="container-site">
          <SectionHeader title="Технические характеристики" />
          <dl className="mt-8 grid gap-px sm:grid-cols-2 lg:grid-cols-3 bg-border rounded-lg overflow-hidden border border-border max-w-5xl">
            {data.specs.map((s, i) => (
              <div key={i} className="bg-white p-5">
                <dt className="text-xs text-muted-foreground">{s.label}</dt>
                <dd className="mt-1 font-semibold text-[15px]">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {relatedProjects.length > 0 && (
        <Portfolio
          projects={relatedProjects}
          title="Построенные объекты этого типа"
          subtitle="Реальные здания, которые мы спроектировали, изготовили и смонтировали."
          showFilters={false}
          limit={3}
        />
      )}

      <Stages stages={stages} title="Как мы работаем" subtitle="Полный цикл в одном договоре — вы общаетесь с одним подрядчиком." />

      <Reviews reviews={SHARED.reviews.slice(0, 3)} title="Отзывы заказчиков" subtitle="" />

      {/* SEO-текст */}
      <section className="section bg-background">
        <div className="container-site">
          <SeoTextBlock blocks={data.seoText} />
        </div>
      </section>

      <section className="section bg-secondary/60">
        <div className="container-site">
          <FaqBlock faq={data.faq} />
        </div>
      </section>

      <FinalCta source={`landing_final_${slug}`} product={slug} />
    </>
  );
}
