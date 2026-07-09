import React from "react";
import { Phone, Mail, MapPin, Clock, FileText } from "lucide-react";
import Seo from "@/components/site/Seo";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import LeadForm from "@/components/site/LeadForm";
import { COMPANY } from "@/data/company";
import { breadcrumbLd, localBusinessLd } from "@/lib/seo";
import { reachGoal } from "@/lib/analytics";

export default function ContactsPage() {
  const crumbs = [
    { title: "Главная", path: "/" },
    { title: "Контакты", path: "/kontakty/" },
  ];

  return (
    <>
      <Seo
        title={`Контакты — ${COMPANY.name}: производство металлоконструкций`}
        description={`Контакты компании ${COMPANY.name}: телефон ${COMPANY.phone}, ${COMPANY.email}. Производство: ${COMPANY.address}. Работаем по всей России.`}
        path="/kontakty/"
        jsonLd={[breadcrumbLd(crumbs), localBusinessLd()]}
      />

      <section className="bg-primary text-white">
        <div className="container-site py-10 md:py-14">
          <Breadcrumbs items={crumbs} />
          <h1 className="mt-6 font-heading font-extrabold text-3xl md:text-[42px]">Контакты</h1>
        </div>
      </section>

      <section className="section bg-background">
        <div className="container-site grid gap-8 lg:grid-cols-[1fr_380px] items-start">
          <div className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-5">
              <a
                href={COMPANY.phoneHref}
                onClick={() => reachGoal("phone_click", { place: "contacts" })}
                className="rounded-lg border border-border bg-white p-6 hover:shadow-lg transition-shadow"
              >
                <Phone className="w-6 h-6 text-accent mb-3" />
                <p className="font-heading font-bold text-lg">{COMPANY.phone}</p>
                <p className="text-sm text-muted-foreground mt-1">Бесплатно по России</p>
              </a>
              <a href={`mailto:${COMPANY.email}`} className="rounded-lg border border-border bg-white p-6 hover:shadow-lg transition-shadow">
                <Mail className="w-6 h-6 text-accent mb-3" />
                <p className="font-heading font-bold text-lg">{COMPANY.email}</p>
                <p className="text-sm text-muted-foreground mt-1">Заявки и коммерческие вопросы</p>
              </a>
              <div className="rounded-lg border border-border bg-white p-6">
                <MapPin className="w-6 h-6 text-accent mb-3" />
                <p className="font-semibold">{COMPANY.address}</p>
                <p className="text-sm text-muted-foreground mt-1">Производство и офис. Посещение цеха — по договорённости.</p>
              </div>
              <div className="rounded-lg border border-border bg-white p-6">
                <Clock className="w-6 h-6 text-accent mb-3" />
                <p className="font-semibold">{COMPANY.workHours}</p>
                <p className="text-sm text-muted-foreground mt-1">Заявки с сайта принимаем круглосуточно</p>
              </div>
            </div>

            {/* Карта: замените запрос на точный адрес компании */}
            <div className="rounded-lg overflow-hidden border border-border">
              <iframe
                title="Карта проезда"
                src="https://yandex.ru/map-widget/v1/?text=Екатеринбург%20улица%20Промышленная%201&z=14"
                width="100%"
                height="360"
                frameBorder="0"
                loading="lazy"
                className="block w-full"
              />
            </div>

            <div className="rounded-lg border border-border bg-white p-6">
              <div className="flex items-center gap-2 mb-4">
                <FileText className="w-5 h-5 text-accent" />
                <h2 className="font-heading font-bold text-lg">Реквизиты</h2>
              </div>
              <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-3 text-sm">
                <div>
                  <dt className="text-muted-foreground">Наименование</dt>
                  <dd className="font-medium mt-0.5">{COMPANY.legalName}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">ИНН / КПП</dt>
                  <dd className="font-medium mt-0.5">{COMPANY.inn} / {COMPANY.kpp}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">ОГРН</dt>
                  <dd className="font-medium mt-0.5">{COMPANY.ogrn}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Юридический адрес</dt>
                  <dd className="font-medium mt-0.5">{COMPANY.address}</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="lg:sticky lg:top-24 rounded-xl border border-border bg-white p-6">
            <p className="font-heading font-bold text-lg">Напишите нам</p>
            <p className="text-sm text-muted-foreground mt-1 mb-4">Ответим в течение рабочего дня.</p>
            <LeadForm variant="full" source="contacts" submitLabel="Отправить" />
          </div>
        </div>
      </section>
    </>
  );
}
