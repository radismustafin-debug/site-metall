import React, { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Phone, ChevronDown, Menu, Clock, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import Logo from "@/components/site/Logo";
import { COMPANY, NAV } from "@/data/company";
import { useLeadModal } from "@/components/site/LeadModal";
import { reachGoal } from "@/lib/analytics";

function Dropdown({ label, items }) {
  return (
    <div className="relative group">
      <button
        type="button"
        className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-foreground/90 hover:text-accent transition-colors"
      >
        {label}
        <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
      </button>
      <div className="absolute left-0 top-full pt-1 opacity-0 invisible translate-y-1 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:visible transition-all duration-150 z-50">
        <div className="bg-white rounded-lg shadow-xl border border-border py-2 min-w-[280px]">
          {items.map((item) => (
            <NavLink
              key={item.slug}
              to={`/${item.slug}/`}
              className="block px-4 py-2.5 text-sm text-foreground hover:bg-muted hover:text-accent transition-colors"
            >
              {item.title}
            </NavLink>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Header() {
  const { openLead } = useLeadModal();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const phoneClick = () => reachGoal("phone_click", { place: "header" });

  return (
    <header className={`sticky top-0 z-40 bg-white transition-shadow ${scrolled ? "shadow-md" : "border-b border-border"}`}>
      {/* верхняя полоса */}
      <div className="hidden lg:block bg-primary text-white/85 text-xs">
        <div className="container-site flex items-center justify-between h-9">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" /> {COMPANY.address} — работаем по всей России
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" /> {COMPANY.workHours}
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a href={`mailto:${COMPANY.email}`} className="hover:text-white transition-colors">
              {COMPANY.email}
            </a>
            <button
              type="button"
              onClick={() => openLead({ title: "Перезвоните мне", subtitle: "Оставьте номер — менеджер перезвонит в течение 15 минут в рабочее время.", variant: "compact", source: "callback_top", submitLabel: "Перезвоните мне" })}
              className="underline underline-offset-2 hover:text-white transition-colors"
            >
              Заказать звонок
            </button>
          </div>
        </div>
      </div>

      {/* основная строка */}
      <div className="container-site flex items-center justify-between gap-3 h-16 md:h-[72px]">
        <Logo />

        <nav className="hidden lg:flex items-center" aria-label="Основное меню">
          <Dropdown label="Что мы строим" items={NAV.buildings} />
          <Dropdown label="Услуги" items={NAV.services} />
          {NAV.main.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `px-3 py-2 text-sm font-medium transition-colors ${isActive ? "text-accent" : "text-foreground/90 hover:text-accent"}`
              }
            >
              {item.title}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={COMPANY.phoneHref}
            onClick={phoneClick}
            className="hidden md:flex flex-col items-end mr-1"
            data-testid="header-phone"
          >
            <span className="font-heading font-bold text-primary leading-none">{COMPANY.phone}</span>
            <span className="text-[11px] text-muted-foreground">бесплатно по России</span>
          </a>
          <a
            href={COMPANY.phoneHref}
            onClick={phoneClick}
            className="md:hidden flex items-center justify-center w-10 h-10 rounded-full bg-accent text-white"
            aria-label="Позвонить"
          >
            <Phone className="w-5 h-5" />
          </a>
          <Button
            className="hidden md:inline-flex cta-btn h-10 px-5"
            onClick={() => openLead({ source: "header_cta" })}
            data-testid="header-cta"
          >
            Рассчитать стоимость
          </Button>

          {/* мобильное меню */}
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                className="lg:hidden flex items-center justify-center w-10 h-10 rounded-md border border-border text-primary"
                aria-label="Открыть меню"
                data-testid="mobile-menu-btn"
              >
                <Menu className="w-5 h-5" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[320px] overflow-y-auto">
              <SheetTitle className="sr-only">Меню</SheetTitle>
              <div className="mt-2 mb-5">
                <Logo />
              </div>
              <nav className="space-y-5" aria-label="Мобильное меню">
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2">Что мы строим</p>
                  {NAV.buildings.map((item) => (
                    <Link
                      key={item.slug}
                      to={`/${item.slug}/`}
                      onClick={() => setMenuOpen(false)}
                      className="block py-1.5 text-[15px] font-medium hover:text-accent"
                    >
                      {item.title}
                    </Link>
                  ))}
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2">Услуги</p>
                  {NAV.services.map((item) => (
                    <Link
                      key={item.slug}
                      to={`/${item.slug}/`}
                      onClick={() => setMenuOpen(false)}
                      className="block py-1.5 text-[15px] font-medium hover:text-accent"
                    >
                      {item.title}
                    </Link>
                  ))}
                </div>
                <div>
                  {NAV.main.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setMenuOpen(false)}
                      className="block py-1.5 text-[15px] font-medium hover:text-accent"
                    >
                      {item.title}
                    </Link>
                  ))}
                </div>
                <div className="pt-4 border-t border-border space-y-3">
                  <a href={COMPANY.phoneHref} onClick={phoneClick} className="block font-heading font-bold text-lg text-primary">
                    {COMPANY.phone}
                  </a>
                  <Button
                    className="w-full cta-btn h-11"
                    onClick={() => {
                      setMenuOpen(false);
                      openLead({ source: "mobile_menu_cta" });
                    }}
                  >
                    Рассчитать стоимость
                  </Button>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
