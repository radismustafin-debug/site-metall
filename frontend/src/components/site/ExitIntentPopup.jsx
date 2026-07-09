import React, { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Percent } from "lucide-react";
import LeadForm from "@/components/site/LeadForm";
import { EXIT_POPUP } from "@/data/company";
import { reachGoal } from "@/lib/analytics";

const STORAGE_KEY = "sk_exit_shown";

// Exit-intent: показывается один раз за сессию на десктопе при уводе курсора вверх.
export default function ExitIntentPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onMouseOut = (e) => {
      if (e.clientY > 8 || e.relatedTarget) return;
      if (window.innerWidth < 1024) return;
      try {
        if (sessionStorage.getItem(STORAGE_KEY)) return;
        sessionStorage.setItem(STORAGE_KEY, "1");
      } catch (err) {
        return;
      }
      reachGoal("exit_popup_shown");
      setOpen(true);
    };
    document.addEventListener("mouseout", onMouseOut);
    return () => document.removeEventListener("mouseout", onMouseOut);
  }, []);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="mx-auto flex items-center justify-center w-14 h-14 rounded-full bg-accent/10 mb-1">
            <Percent className="w-7 h-7 text-accent" />
          </div>
          <DialogTitle className="text-2xl text-center">{EXIT_POPUP.title}</DialogTitle>
          <DialogDescription className="text-center">{EXIT_POPUP.subtitle}</DialogDescription>
        </DialogHeader>
        <LeadForm
          variant="compact"
          source="exit_popup"
          submitLabel="Получить скидку 5%"
          microtext="Скидка действует на услуги проектирования при заказе до конца месяца."
          onSuccess={() => setOpen(false)}
        />
      </DialogContent>
    </Dialog>
  );
}
