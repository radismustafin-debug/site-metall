import React from "react";
import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import Logo from "@/components/site/Logo";
import { COMPANY, NAV } from "@/data/company";
import { reachGoal } from "@/lib/analytics";

const LEGAL_LINKS = [
  { path: "/politika-konfidencialnosti/", title: "Политика конфиденциальности" },
  { path: "/soglasie/", title: "Согласие на обработку данных" },
  { path: "/polzovatelskoe-soglashenie/", title: "Пользовательское соглашение" },
];

export default function Footer() {
  return (
    <footer className="bg-primary text-white/80">
      <div className="container-site py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo dark />
            <p className="mt-4 text-sm leading-relaxed">
              Проектируем, изготавливаем и монтируем каркасные здания из сварных металлоконструкций по всей России с {COMPANY.foundedYear} года.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm">
              <li>
                <a
                  href={COMPANY.phoneHref}
                  onClick={() => reachGoal("phone_click", { place: "footer" })}
                  className="flex items-center gap-2 font-semibold text-white hover:text-accent transition-colors"
                >
                  <Phone className="w-4 h-4 text-accent" /> {COMPANY.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-2 hover:text-accent transition-colors">
                  <Mail className="w-4 h-4 text-accent" /> {COMPANY.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-accent mt-0.5 shrink-0" /> {COMPANY.address}
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-accent" /> {COMPANY.workHours}
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-bold text-white mb-4">Что мы строим</h3>
            <ul className="space-y-2 text-sm">
              {NAV.buildings.map((item) => (
                <li key={item.slug}>
                  <Link to={`/${item.slug}/`} className="hover:text-accent transition-colors">
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-bold text-white mb-4">Услуги</h3>
            <ul className="space-y-2 text-sm">
              {NAV.services.map((item) => (
                <li key={item.slug}>
                  <Link to={`/${item.slug}/`} className="hover:text-accent transition-colors">
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-bold text-white mb-4">Компания</h3>
            <ul className="space-y-2 text-sm">
              {NAV.main.map((item) => (
                <li key={item.path}>
                  <Link to={item.path} className="hover:text-accent transition-colors">
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 text-xs text-white/50 space-y-1">
              <p>{COMPANY.legalName}</p>
              <p>ИНН {COMPANY.inn} · ОГРН {COMPANY.ogrn}</p>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-white/50">
          <p>© {COMPANY.foundedYear}–2026 {COMPANY.legalName}. Все права защищены.</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {LEGAL_LINKS.map((item) => (
              <li key={item.path}>
                <Link to={item.path} className="hover:text-white transition-colors">
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-4 text-[11px] leading-relaxed text-white/35">
          Информация о ценах на сайте носит справочный характер и не является публичной офертой (ст. 437 ГК РФ). Точная стоимость определяется договором после осмотра площадки и разработки проекта.
        </p>
      </div>
      {/* отступ под мобильную панель звонка */}
      <div className="h-16 md:hidden" aria-hidden="true" />
    </footer>
  );
}
