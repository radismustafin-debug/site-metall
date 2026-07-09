import React, { useMemo, useState } from "react";
import { Calculator, Info } from "lucide-react";
import Seo from "@/components/site/Seo";
import LeadForm, { nativeSelectCls } from "@/components/site/LeadForm";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { CALC_CONFIG } from "@/data/company";
import { breadcrumbLd } from "@/lib/seo";
import { reachGoal } from "@/lib/analytics";
import { formatNumber as fmt } from "@/lib/format";
import { PageHero } from "@/components/site/sections/Shared";
import { FinalCta } from "@/components/site/sections/HomeSections";

export default function CalculatorPage() {
  const [typeId, setTypeId] = useState(CALC_CONFIG.types[0].id);
  const [width, setWidth] = useState(18);
  const [length, setLength] = useState(36);
  const [height, setHeight] = useState(6);
  const [options, setOptions] = useState([]);
  const [touched, setTouched] = useState(false);

  const crumbs = [
    { title: "Главная", path: "/" },
    { title: "Расчёт стоимости", path: "/raschet-stoimosti/" },
  ];

  const type = CALC_CONFIG.types.find((t) => t.id === typeId);

  const result = useMemo(() => {
    const area = width * length;
    let pricePerM2 = type.base * (CALC_CONFIG.heightFactor[height] || 1);
    // скидка за масштаб: крупные здания дешевле за м²
    if (area > 2000) pricePerM2 *= 0.92;
    else if (area > 1000) pricePerM2 *= 0.96;
    for (const opt of CALC_CONFIG.options) {
      if (options.includes(opt.id)) pricePerM2 *= opt.factor;
    }
    const total = pricePerM2 * area;
    return { area, low: total * 0.93, high: total * 1.07 };
  }, [type, width, length, height, options]);

  // Параметры расчёта уходят в заявку вместе с контактами — менеджеру не
  // придётся переспрашивать то, что клиент уже настроил.
  const leadContext = useMemo(() => {
    const opts = CALC_CONFIG.options.filter((o) => options.includes(o.id)).map((o) => o.label);
    return [
      `Калькулятор: ${type.label}, ${width}×${length}×${height} м (${fmt(result.area)} м²)`,
      opts.length ? `Опции: ${opts.join(", ")}` : null,
      `Предварительная оценка: ${fmt(result.low)} – ${fmt(result.high)} ₽`,
    ]
      .filter(Boolean)
      .join("\n");
  }, [type, width, length, height, options, result]);

  const touch = () => {
    if (!touched) {
      setTouched(true);
      reachGoal("calc_use");
    }
  };

  const toggleOption = (id) => {
    touch();
    setOptions((prev) => (prev.includes(id) ? prev.filter((o) => o !== id) : [...prev, id]));
  };

  return (
    <>
      <Seo
        title="Расчёт стоимости здания из металлоконструкций — онлайн-калькулятор"
        description="Онлайн-калькулятор стоимости каркасного здания из сварных металлоконструкций: выберите тип, размеры и комплектацию — получите ориентировочную цену за 1 минуту."
        path="/raschet-stoimosti/"
        jsonLd={[breadcrumbLd(crumbs)]}
      />

      <PageHero
        crumbs={crumbs}
        title="Онлайн-расчёт стоимости здания"
        subtitle="Задайте параметры — калькулятор покажет ориентировочную вилку цены. Точную смету бесплатно подготовит инженер после замеров."
      />

      <section className="section bg-background">
        <div className="container-site grid gap-8 lg:grid-cols-[1fr_380px] items-start">
          {/* Параметры */}
          <div className="rounded-xl border border-border bg-white p-6 md:p-8 space-y-7">
            <div>
              <label htmlFor="calc-type" className="block font-semibold mb-2">Тип здания</label>
              <select
                id="calc-type"
                className={nativeSelectCls}
                value={typeId}
                onChange={(e) => {
                  touch();
                  setTypeId(e.target.value);
                }}
                data-testid="calc-type"
              >
                {CALC_CONFIG.types.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.label} — от {fmt(t.base)} ₽/м²
                  </option>
                ))}
              </select>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <label className="font-semibold">Ширина (пролёт)</label>
                <span className="font-heading font-bold text-accent">{width} м</span>
              </div>
              <Slider value={[width]} min={9} max={48} step={3} onValueChange={([v]) => { touch(); setWidth(v); }} data-testid="calc-width" />
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <label className="font-semibold">Длина</label>
                <span className="font-heading font-bold text-accent">{length} м</span>
              </div>
              <Slider value={[length]} min={12} max={120} step={6} onValueChange={([v]) => { touch(); setLength(v); }} data-testid="calc-length" />
            </div>

            <div>
              <label className="block font-semibold mb-2">Высота до низа ферм</label>
              <div className="flex flex-wrap gap-2">
                {Object.keys(CALC_CONFIG.heightFactor).map((h) => (
                  <button
                    key={h}
                    type="button"
                    onClick={() => {
                      touch();
                      setHeight(Number(h));
                    }}
                    className={`px-4 py-2 rounded-md border text-sm font-medium transition-colors ${
                      height === Number(h) ? "bg-primary text-white border-primary" : "bg-white border-border hover:border-primary/50"
                    }`}
                  >
                    {h} м
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block font-semibold mb-2">Дополнительно</label>
              <div className="space-y-2">
                {CALC_CONFIG.options.map((opt) => (
                  <label
                    key={opt.id}
                    className="flex items-center gap-3 cursor-pointer rounded-md border border-border px-4 py-3 hover:border-primary/50 transition-colors"
                  >
                    <Checkbox checked={options.includes(opt.id)} onCheckedChange={() => toggleOption(opt.id)} />
                    <span className="text-sm font-medium">{opt.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Результат + форма */}
          <div className="lg:sticky lg:top-24 space-y-5">
            <div className="rounded-xl bg-primary text-white p-6">
              <div className="flex items-center gap-2 text-white/60 text-sm">
                <Calculator className="w-4 h-4" /> Предварительный расчёт
              </div>
              <p className="mt-3 text-sm text-white/70">
                Площадь: <span className="font-semibold text-white">{fmt(result.area)} м²</span>
              </p>
              <p className="mt-2 font-heading font-extrabold text-2xl md:text-[28px] leading-tight text-accent" data-testid="calc-result">
                {fmt(result.low)} – {fmt(result.high)} ₽
              </p>
              <p className="mt-3 flex items-start gap-2 text-xs text-white/55 leading-relaxed">
                <Info className="w-4 h-4 shrink-0 mt-0.5" /> {CALC_CONFIG.disclaimer}
              </p>
            </div>
            <div className="rounded-xl border border-border bg-white p-6">
              <p className="font-heading font-bold text-lg">Получить точную смету</p>
              <p className="text-sm text-muted-foreground mt-1 mb-4">
                Инженер уточнит детали и пришлёт КП с фиксированной ценой за 1 день.
              </p>
              <LeadForm
                variant="compact"
                source="calculator"
                product={type.slug}
                context={leadContext}
                submitLabel="Получить смету"
              />
            </div>
          </div>
        </div>
      </section>

      <FinalCta source="calculator_final" />
    </>
  );
}
