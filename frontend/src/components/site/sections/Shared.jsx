import React from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { getIcon } from "@/lib/icons";
import { useLeadModal } from "@/components/site/LeadModal";
import Breadcrumbs from "@/components/site/Breadcrumbs";

// Тёмная шапка внутренних страниц: крошки + H1 (+ подзаголовок/доп. контент)
export function PageHero({ crumbs, title, subtitle, children }) {
  return (
    <section className="bg-primary text-white">
      <div className="container-site py-10 md:py-14">
        <Breadcrumbs items={crumbs} />
        <h1 className="mt-6 font-heading font-extrabold text-3xl md:text-[42px] leading-tight max-w-4xl">{title}</h1>
        {subtitle && <p className="mt-4 text-lg text-white/80 max-w-2xl">{subtitle}</p>}
        {children}
      </div>
    </section>
  );
}

/**
 * Общая таблица цен (главная и посадочные).
 * columns: [{ key, label, render?(row), className? }]
 * ctaFor(row) → { source, product } для кнопки «Точный расчёт».
 */
export function PricingTable({ columns, rows, ctaFor }) {
  const { openLead } = useLeadModal();
  return (
    <div className="overflow-x-auto rounded-lg border border-border bg-white">
      <table className="w-full text-sm min-w-[640px]">
        <thead>
          <tr className="bg-primary text-white text-left">
            {columns.map((c) => (
              <th key={c.key} className="px-4 py-3.5 font-semibold">
                {c.label}
              </th>
            ))}
            <th className="px-4 py-3.5" />
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-t border-border hover:bg-muted/60 transition-colors">
              {columns.map((c) => (
                <td key={c.key} className={`px-4 py-3 ${c.className || ""}`}>
                  {c.render ? c.render(row) : row[c.key]}
                </td>
              ))}
              <td className="px-4 py-3 text-right">
                <button
                  type="button"
                  onClick={() => openLead(ctaFor(row))}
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
  );
}

export function SectionHeader({ title, subtitle, center = false, dark = false }) {
  return (
    <div className={center ? "text-center" : ""}>
      <h2 className={`section-title ${dark ? "text-white" : ""}`}>{title}</h2>
      {subtitle && (
        <p className={`section-subtitle ${center ? "mx-auto" : ""} ${dark ? "text-white/70" : ""}`}>{subtitle}</p>
      )}
    </div>
  );
}

// Универсальная сетка «иконка + заголовок + текст»
export function IconGrid({ items, columns = 3, dark = false }) {
  const cols = { 2: "sm:grid-cols-2", 3: "sm:grid-cols-2 lg:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" }[columns];
  return (
    <div className={`grid gap-5 ${cols}`}>
      {items.map((item, i) => {
        const Icon = getIcon(item.icon);
        return (
          <div
            key={i}
            className={`rounded-lg p-6 transition-shadow hover:shadow-lg ${dark ? "bg-white/5 border border-white/10" : "bg-white border border-border"}`}
          >
            <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
              <Icon className="w-6 h-6 text-accent" />
            </div>
            <h3 className={`font-heading font-bold text-lg mb-2 ${dark ? "text-white" : "text-foreground"}`}>{item.title}</h3>
            <p className={`text-sm leading-relaxed ${dark ? "text-white/65" : "text-muted-foreground"}`}>{item.text}</p>
          </div>
        );
      })}
    </div>
  );
}

// Оранжевая CTA-полоса между секциями
export function CtaBanner({ title, buttonLabel = "Получить точный расчёт", source = "cta_banner", product = "" }) {
  const { openLead } = useLeadModal();
  return (
    <div className="rounded-xl bg-accent text-white p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
      <p className="font-heading font-bold text-xl md:text-2xl max-w-2xl">{title}</p>
      <Button
        onClick={() => openLead({ source, product })}
        className="h-12 px-7 bg-white text-accent hover:bg-white/90 font-semibold text-base shrink-0"
      >
        {buttonLabel}
      </Button>
    </div>
  );
}

// SEO-текст (заголовки + абзацы)
export function SeoTextBlock({ blocks }) {
  return (
    <div className="max-w-3xl space-y-8">
      {blocks.map((block, i) => (
        <div key={i}>
          <h2 className="font-heading font-bold text-xl md:text-2xl mb-3">{block.title}</h2>
          {block.paragraphs.map((p, j) => (
            <p key={j} className="text-muted-foreground leading-relaxed mb-3">
              {p}
            </p>
          ))}
        </div>
      ))}
    </div>
  );
}

export function FaqBlock({ faq, title = "Частые вопросы" }) {
  return (
    <div>
      <SectionHeader title={title} />
      <Accordion type="single" collapsible className="mt-8 max-w-3xl">
        {faq.map((item, i) => (
          <AccordionItem key={i} value={`faq-${i}`}>
            <AccordionTrigger className="text-left font-heading font-semibold text-base hover:text-accent hover:no-underline">
              {item.q}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed text-[15px]">{item.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}

// Список «заголовок + абзацы + маркеры» для сервисных страниц и статей
export function ContentSections({ sections }) {
  return (
    <div className="max-w-3xl space-y-10">
      {sections.map((s, i) => (
        <section key={i}>
          <h2 className="font-heading font-bold text-xl md:text-2xl mb-4">{s.title}</h2>
          {s.paragraphs.map((p, j) => (
            <p key={j} className="text-foreground/80 leading-relaxed mb-3">
              {p}
            </p>
          ))}
          {s.bullets && s.bullets.length > 0 && (
            <ul className="mt-3 space-y-2">
              {s.bullets.map((b, j) => (
                <li key={j} className="flex items-start gap-2.5 text-foreground/80 leading-relaxed">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                  {b}
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </div>
  );
}
