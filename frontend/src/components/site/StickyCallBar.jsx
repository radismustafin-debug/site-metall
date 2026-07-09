import React from "react";
import { Phone, Calculator } from "lucide-react";
import { COMPANY } from "@/data/company";
import { useLeadModal } from "@/components/site/LeadModal";
import { reachGoal } from "@/lib/analytics";

// Фиксированная панель на мобильных: звонок + заявка всегда под рукой.
export default function StickyCallBar() {
  const { openLead } = useLeadModal();
  return (
    <div className="fixed bottom-0 inset-x-0 z-40 md:hidden grid grid-cols-2 shadow-[0_-4px_16px_rgba(0,0,0,0.15)]">
      <a
        href={COMPANY.phoneHref}
        onClick={() => reachGoal("phone_click", { place: "sticky_bar" })}
        className="flex items-center justify-center gap-2 h-14 bg-primary text-white font-semibold text-sm"
        data-testid="sticky-call"
      >
        <Phone className="w-4 h-4" /> Позвонить
      </a>
      <button
        type="button"
        onClick={() => openLead({ source: "sticky_bar" })}
        className="flex items-center justify-center gap-2 h-14 bg-accent text-white font-semibold text-sm"
        data-testid="sticky-calc"
      >
        <Calculator className="w-4 h-4" /> Рассчитать
      </button>
    </div>
  );
}
