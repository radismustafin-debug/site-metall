import React, { createContext, useCallback, useContext, useMemo, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import LeadForm from "@/components/site/LeadForm";
import { reachGoal } from "@/lib/analytics";

const LeadModalContext = createContext({ openLead: () => {} });

export function useLeadModal() {
  return useContext(LeadModalContext);
}

// Провайдер модального окна заявки: любой CTA на сайте вызывает openLead({...}).
export function LeadModalProvider({ children }) {
  const [state, setState] = useState({ open: false });

  const openLead = useCallback((options = {}) => {
    reachGoal("lead_open", { form: options.source || "modal" });
    setState({ open: true, ...options });
  }, []);

  const value = useMemo(() => ({ openLead }), [openLead]);

  return (
    <LeadModalContext.Provider value={value}>
      {children}
      <Dialog open={state.open} onOpenChange={(open) => setState((s) => ({ ...s, open }))}>
        <DialogContent className="sm:max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl">{state.title || "Рассчитать стоимость"}</DialogTitle>
            <DialogDescription>
              {state.subtitle || "Оставьте контакты — инженер подготовит расчёт и перезвонит в течение 2 часов."}
            </DialogDescription>
          </DialogHeader>
          <LeadForm
            variant={state.variant || "full"}
            source={state.source || "modal"}
            product={state.product || ""}
            context={state.context || ""}
            submitLabel={state.submitLabel || "Получить расчёт"}
            microtext={state.microtext || "Расчёт за 2 часа. Без обязательств."}
            onSuccess={() => setState((s) => ({ ...s, open: false }))}
          />
        </DialogContent>
      </Dialog>
    </LeadModalContext.Provider>
  );
}
