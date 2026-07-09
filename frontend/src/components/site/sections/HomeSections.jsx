import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getIcon } from "@/lib/icons";
import { BADGES, BUILDING_TYPES, WORK_STAGES, PRODUCTION, PRICE_TABLE, PARTNERS } from "@/data/company";
import { SectionHeader } from "@/components/site/sections/Shared";
import { useLeadModal } from "@/components/site/LeadModal";
import LeadForm from "@/components/site/LeadForm";

export function TrustBadges() {
  return (
    <section className="bg-primary text-white">
      <div className="container-site py-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
        {BADGES.map((b, i) => {
          const Icon = getIcon(b.icon);
          return (
            <div key={i} className="flex items-center gap-3">
              <Icon className="w-8 h-8 text-accent shrink-0" />
              <div>
                <p className="font-heading font-extrabold text-xl leading-none">{b.value}</p>
                <p className="text-xs text-white/60 mt-1">{b.label}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function BuildTypes({ title = "Что мы строим", subtitle = "Типовые решения — от холодного ангара до торгового центра. Каждое здание проектируем под задачу заказчика." }) {
  return (
    <section className="section bg-background" id="types">
      <div className="container-site">
        <SectionHeader title={title} subtitle={subtitle} />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BUILDING_TYPES.map((t) => (
            <Link
              key={t.slug}
              to={`/${t.slug}/`}
              className="group rounded-lg overflow-hidden bg-white border border-border hover:shadow-xl transition-all duration-300"
              data-testid={`type-card-${t.slug}`}
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={t.image}
                  alt={t.title}
                  loading="lazy"
                  width="800"
                  height="600"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded bg-primary/85 text-white text-xs font-semibold">
                  {t.priceFrom}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-heading font-bold text-lg group-hover:text-accent transition-colors">{t.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{t.description}</p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                  Подробнее <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Stages({ stages = WORK_STAGES, title = "Полный цикл работ", subtitle = "Один подрядчик и один договор на все этапы — от эскиза до сдачи здания." }) {
  return (
    <section className="section bg-primary text-white">
      <div className="container-site">
        <SectionHeader title={title} subtitle={subtitle} dark />
        <ol className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 relative">
          {stages.map((s, i) => {
            const Icon = getIcon(s.icon || "BadgeCheck");
            return (
              <li key={i} className="relative pl-2">
                <div className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-11 h-11 rounded-full bg-accent text-white font-heading font-bold text-lg shrink-0">
                    {i + 1}
                  </span>
                  <Icon className="w-6 h-6 text-accent/80" />
                  {s.term && <span className="ml-auto text-xs px-2 py-1 rounded bg-white/10 text-white/70">{s.term}</span>}
                </div>
                <h3 className="mt-3 font-heading font-bold text-lg">{s.title}</h3>
                <p className="mt-1.5 text-sm text-white/65 leading-relaxed">{s.text}</p>
                {/* шкала прогресса */}
                <div className="mt-4 h-1 rounded bg-white/10 overflow-hidden">
                  <div className="h-full bg-accent" style={{ width: `${((i + 1) / stages.length) * 100}%` }} />
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

export function Production() {
  return (
    <section className="section bg-background">
      <div className="container-site">
        <SectionHeader title={PRODUCTION.title} subtitle={PRODUCTION.subtitle} />
        <div className="mt-10 grid gap-8 lg:grid-cols-2 items-start">
          <div className="rounded-lg overflow-hidden border border-border">
            <img src={PRODUCTION.image} alt="Производственный цех металлоконструкций" loading="lazy" width="1200" height="700" className="w-full h-auto" />
          </div>
          <div>
            <div className="grid sm:grid-cols-2 gap-4">
              {PRODUCTION.facts.map((f, i) => {
                const Icon = getIcon(f.icon);
                return (
                  <div key={i} className="flex items-start gap-3 rounded-lg bg-white border border-border p-4">
                    <Icon className="w-6 h-6 text-accent shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs text-muted-foreground">{f.label}</p>
                      <p className="font-semibold text-sm mt-0.5">{f.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-5 rounded-lg bg-secondary p-5">
              <p className="font-heading font-bold text-sm mb-3">Сертификаты и допуски</p>
              <ul className="space-y-2">
                {PRODUCTION.certs.map((c, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-foreground/80">
                    <Check className="w-4 h-4 text-accent shrink-0" /> {c}
                  </li>
                ))}
              </ul>
              <Link to="/sertifikaty/" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline">
                Все документы <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PriceTable() {
  const { openLead } = useLeadModal();
  return (
    <section className="section bg-secondary/60" id="prices">
      <div className="container-site">
        <SectionHeader
          title="Цены и сроки"
          subtitle="Ориентировочная стоимость типовых зданий «под ключ» в 2026 году. Итоговая цена зависит от снегового района, утепления и комплектации."
        />
        <div className="mt-8 overflow-x-auto rounded-lg border border-border bg-white">
          <table className="w-full text-sm min-w-[640px]">
            <thead>
              <tr className="bg-primary text-white text-left">
                <th className="px-4 py-3.5 font-semibold">Тип здания</th>
                <th className="px-4 py-3.5 font-semibold">Типовой размер</th>
                <th className="px-4 py-3.5 font-semibold">Цена за м²</th>
                <th className="px-4 py-3.5 font-semibold">Срок «под ключ»</th>
                <th className="px-4 py-3.5" />
              </tr>
            </thead>
            <tbody>
              {PRICE_TABLE.rows.map((row, i) => (
                <tr key={i} className="border-t border-border hover:bg-muted/60 transition-colors">
                  <td className="px-4 py-3 font-medium">
                    <Link to={`/${row.slug}/`} className="hover:text-accent transition-colors">
                      {row.type}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{row.example}</td>
                  <td className="px-4 py-3 font-heading font-bold text-accent whitespace-nowrap">{row.price}</td>
                  <td className="px-4 py-3">{row.term}</td>
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => openLead({ source: "price_table", product: row.slug })}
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
        <p className="mt-4 text-xs text-muted-foreground max-w-3xl">{PRICE_TABLE.note}</p>
        <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 rounded-lg border border-accent/40 bg-accent/5 px-5 py-4">
          <AlertTriangle className="w-5 h-5 text-accent shrink-0" />
          <p className="text-sm font-medium">{PRICE_TABLE.urgency}</p>
          <Button onClick={() => openLead({ source: "price_urgency" })} className="cta-btn h-10 px-5 sm:ml-auto shrink-0">
            Забронировать сроки
          </Button>
        </div>
      </div>
    </section>
  );
}

export function Comparison({ comparison }) {
  if (!comparison) return null;
  return (
    <section className="section bg-background">
      <div className="container-site">
        <SectionHeader
          title="Сварной каркас, ЛСТК или железобетон?"
          subtitle="Честное сравнение технологий — выбирайте по задаче, а не по рекламе."
        />
        <div className="mt-8 overflow-x-auto rounded-lg border border-border bg-white">
          <table className="w-full text-sm min-w-[720px]">
            <thead>
              <tr className="bg-primary text-white text-left">
                <th className="px-4 py-3.5 font-semibold">Параметр</th>
                <th className="px-4 py-3.5 font-semibold bg-accent">Сварной металлокаркас</th>
                <th className="px-4 py-3.5 font-semibold">ЛСТК</th>
                <th className="px-4 py-3.5 font-semibold">Железобетон</th>
              </tr>
            </thead>
            <tbody>
              {comparison.rows.map((row, i) => (
                <tr key={i} className="border-t border-border">
                  <td className="px-4 py-3 font-medium">{row.param}</td>
                  <td className="px-4 py-3 bg-accent/5 font-medium">{row.welded}</td>
                  <td className="px-4 py-3 text-muted-foreground">{row.lstk}</td>
                  <td className="px-4 py-3 text-muted-foreground">{row.concrete}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-muted-foreground max-w-3xl">{comparison.conclusion}</p>
      </div>
    </section>
  );
}

export function Reviews({ reviews, title = "Отзывы и партнёры", subtitle = "Нам доверяют производственные, логистические и торговые компании по всей России." }) {
  if (!reviews || !reviews.length) return null;
  return (
    <section className="section bg-secondary/60">
      <div className="container-site">
        <SectionHeader title={title} subtitle={subtitle} />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r, i) => (
            <figure key={i} className="rounded-lg bg-white border border-border p-6 flex flex-col">
              <blockquote className="text-sm leading-relaxed text-foreground/80 flex-1">«{r.text}»</blockquote>
              <figcaption className="mt-5 pt-4 border-t border-border flex items-center gap-3">
                <span className="flex items-center justify-center w-10 h-10 rounded-full bg-primary text-white font-heading font-bold text-sm shrink-0">
                  {r.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
                </span>
                <span>
                  <span className="block font-semibold text-sm">{r.name}</span>
                  <span className="block text-xs text-muted-foreground">
                    {r.position}, {r.company}
                  </span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-10">
          <p className="text-center text-xs uppercase tracking-widest text-muted-foreground mb-5">Среди наших клиентов</p>
          <div className="flex flex-wrap justify-center gap-x-10 gap-y-4">
            {PARTNERS.map((p) => (
              <span key={p} className="font-heading font-bold text-lg text-foreground/35 select-none">
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function FinalCta({
  title = "Остались вопросы? Получите бесплатную консультацию",
  subtitle = "Оставьте контакты — инженер перезвонит, ответит на вопросы и подготовит расчёт по вашему объекту.",
  source = "final_cta",
  product = "",
}) {
  return (
    <section className="section bg-primary text-white relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.07] bg-repeat"
        style={{ backgroundImage: "url('/img/hero-building.svg')", backgroundSize: "900px" }}
        aria-hidden="true"
      />
      <div className="container-site relative grid gap-10 lg:grid-cols-2 items-center">
        <div>
          <h2 className="section-title text-white">{title}</h2>
          <p className="section-subtitle text-white/70">{subtitle}</p>
          <ul className="mt-6 space-y-2.5">
            {["Предварительный расчёт за 2 часа", "Коммерческое предложение за 1 день", "Бесплатный выезд замерщика на объект"].map((t) => (
              <li key={t} className="flex items-center gap-2.5 text-sm text-white/80">
                <Check className="w-4 h-4 text-accent shrink-0" /> {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl bg-white/[0.06] border border-white/10 backdrop-blur p-6 md:p-8">
          <LeadForm variant="full" source={source} product={product} submitLabel="Перезвоните мне" dark />
        </div>
      </div>
    </section>
  );
}
