import React, { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Link } from "react-router-dom";
import { NAV, LEGAL_PATHS } from "@/data/company";
import { getUtm, reachGoal } from "@/lib/analytics";

const API = `${process.env.REACT_APP_BACKEND_URL || ""}/api`;

// Маска российского номера: +7 (XXX) XXX-XX-XX. Пустой ввод остаётся пустым,
// чтобы поле можно было очистить.
export function formatPhone(raw) {
  let digits = raw.replace(/\D/g, "");
  if (!digits) return "";
  if (digits.startsWith("8")) digits = "7" + digits.slice(1);
  if (!digits.startsWith("7")) digits = "7" + digits;
  digits = digits.slice(0, 11);
  const parts = ["+7"];
  if (digits.length > 1) parts.push(" (" + digits.slice(1, 4));
  if (digits.length >= 4) parts.push(") " + digits.slice(4, 7));
  if (digits.length >= 7) parts.push("-" + digits.slice(7, 9));
  if (digits.length >= 9) parts.push("-" + digits.slice(9, 11));
  return parts.join("");
}

// Единый стиль нативного <select> (используется и в калькуляторе)
export const nativeSelectCls =
  "h-12 w-full rounded-md border border-input bg-white px-3 text-base text-foreground focus:outline-none focus:ring-2 focus:ring-ring";

const BUILDING_OPTIONS = [
  { value: "", label: "Тип здания (не обязательно)" },
  ...NAV.buildings.slice(0, 6).map((b) => ({ value: b.slug, label: b.title })),
  { value: "other", label: "Другое" },
];

/**
 * Форма захвата заявки.
 * variant: "compact" — имя + телефон; "full" — все поля.
 * source — имя формы для аналитики/CRM (также делает testid уникальными).
 * product — предвыбранный тип здания (slug посадочной).
 * context — доп. информация, попадает в комментарий заявки (например, параметры калькулятора).
 */
export default function LeadForm({
  variant = "full",
  source = "form",
  product = "",
  context = "",
  submitLabel = "Получить расчёт",
  microtext = "Расчёт за 2 часа. Без обязательств.",
  dark = false,
  onSuccess,
}) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    buildingType: product,
    area: "",
    comment: "",
  });
  const [consent, setConsent] = useState(true);
  const [loading, setLoading] = useState(false);

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });
  const phoneDigits = form.phone.replace(/\D/g, "");
  const canSubmit = form.name.trim() && phoneDigits.length === 11 && consent && !loading;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!canSubmit) {
      if (!consent) toast.error("Подтвердите согласие на обработку персональных данных");
      else toast.error("Укажите имя и телефон полностью");
      return;
    }
    setLoading(true);
    try {
      const comment = [form.comment.trim(), context].filter(Boolean).join("\n") || null;
      await axios.post(`${API}/leads`, {
        name: form.name.trim(),
        phone: form.phone,
        email: form.email.trim() || null,
        building_type: form.buildingType || null,
        area: form.area.trim() || null,
        comment,
        page: window.location.pathname,
        form_name: source,
        utm: getUtm(),
      });
      reachGoal("lead_submit", { form: source });
      toast.success("Заявка отправлена! Инженер свяжется с вами в ближайшее время.");
      setForm({ name: "", phone: "", email: "", buildingType: product, area: "", comment: "" });
      if (onSuccess) onSuccess();
    } catch (err) {
      toast.error("Не удалось отправить заявку. Позвоните нам — мы на связи.");
    } finally {
      setLoading(false);
    }
  };

  const inputCls = "h-12 text-base bg-white text-foreground";

  return (
    <form onSubmit={handleSubmit} className="space-y-3" data-testid={`lead-form-${source}`}>
      <Input
        className={inputCls}
        placeholder="Ваше имя"
        value={form.name}
        onChange={set("name")}
        autoComplete="name"
        data-testid={`lead-name-${source}`}
      />
      <Input
        className={inputCls}
        type="tel"
        inputMode="tel"
        placeholder="+7 (___) ___-__-__"
        value={form.phone}
        onChange={(e) => setForm({ ...form, phone: formatPhone(e.target.value) })}
        autoComplete="tel"
        data-testid={`lead-phone-${source}`}
      />
      {variant === "full" && (
        <>
          <Input
            className={inputCls}
            type="email"
            inputMode="email"
            placeholder="Email (не обязательно)"
            value={form.email}
            onChange={set("email")}
            autoComplete="email"
            data-testid={`lead-email-${source}`}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <select
              className={nativeSelectCls}
              value={form.buildingType}
              onChange={set("buildingType")}
              aria-label="Тип здания"
              data-testid={`lead-building-type-${source}`}
            >
              {BUILDING_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
            <Input
              className={inputCls}
              type="text"
              inputMode="numeric"
              placeholder="Площадь, м²"
              value={form.area}
              onChange={set("area")}
              data-testid={`lead-area-${source}`}
            />
          </div>
          <Textarea
            className="bg-white text-foreground text-base min-h-[70px]"
            placeholder="Комментарий: город, задача, сроки"
            value={form.comment}
            onChange={set("comment")}
            data-testid={`lead-comment-${source}`}
          />
        </>
      )}
      <Button
        type="submit"
        disabled={loading}
        className="w-full h-12 text-base cta-btn"
        data-testid={`lead-submit-${source}`}
      >
        {loading ? "Отправляем..." : submitLabel}
      </Button>
      <p className={`text-xs ${dark ? "text-white/60" : "text-muted-foreground"}`}>{microtext}</p>
      <label className="flex items-start gap-2 cursor-pointer">
        <Checkbox
          checked={consent}
          onCheckedChange={(v) => setConsent(Boolean(v))}
          className="mt-0.5 bg-white"
          data-testid={`lead-consent-${source}`}
        />
        <span className={`text-xs leading-snug ${dark ? "text-white/60" : "text-muted-foreground"}`}>
          Соглашаюсь на{" "}
          <Link to={LEGAL_PATHS.consent} className="underline hover:text-accent" target="_blank">
            обработку персональных данных
          </Link>{" "}
          согласно{" "}
          <Link to={LEGAL_PATHS.privacy} className="underline hover:text-accent" target="_blank">
            политике конфиденциальности
          </Link>
        </span>
      </label>
    </form>
  );
}
