import React from "react";
import { useParams, Navigate } from "react-router-dom";
import { MapPin, Ruler, CalendarClock, Users, Check } from "lucide-react";
import Seo from "@/components/site/Seo";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import LeadForm from "@/components/site/LeadForm";
import Portfolio from "@/components/site/sections/Portfolio";
import { PROJECTS } from "@/data/projects";
import { CATEGORY_IMAGES, CATEGORY_NAMES } from "@/data/company";
import { breadcrumbLd } from "@/lib/seo";

export default function ProjectPage() {
  const { id } = useParams();
  const project = PROJECTS.find((p) => p.id === id);
  if (!project) return <Navigate to="/obekty/" replace />;

  const crumbs = [
    { title: "Главная", path: "/" },
    { title: "Объекты", path: "/obekty/" },
    { title: project.title, path: `/obekty/${project.id}/` },
  ];
  const related = PROJECTS.filter((p) => p.category === project.category && p.id !== project.id);

  const facts = [
    { icon: MapPin, label: "Локация", value: `${project.location}, ${project.year}` },
    { icon: Ruler, label: "Габариты / площадь", value: `${project.size} · ${project.area}` },
    { icon: CalendarClock, label: "Срок реализации", value: project.term },
    { icon: Users, label: "Заказчик", value: project.client },
  ];

  return (
    <>
      <Seo
        title={`${project.title} — ${project.area}, ${project.location} | Кейс`}
        description={`${project.title}: ${project.description}`}
        path={`/obekty/${project.id}/`}
        jsonLd={[breadcrumbLd(crumbs)]}
      />

      <section className="bg-primary text-white">
        <div className="container-site py-10 md:py-14">
          <Breadcrumbs items={crumbs} />
          <span className="mt-6 inline-block px-3 py-1 rounded bg-accent text-white text-xs font-bold">
            {CATEGORY_NAMES[project.category]}
          </span>
          <h1 className="mt-3 font-heading font-extrabold text-3xl md:text-[42px] leading-tight max-w-3xl">{project.title}</h1>
        </div>
      </section>

      <section className="section bg-background">
        <div className="container-site grid gap-8 lg:grid-cols-[1fr_380px] items-start">
          <div>
            <div className="rounded-lg overflow-hidden border border-border">
              <img
                src={CATEGORY_IMAGES[project.category]}
                alt={project.title}
                width="800"
                height="600"
                className="w-full h-auto"
              />
            </div>
            <div className="mt-6 grid sm:grid-cols-2 gap-4">
              {facts.map((f, i) => (
                <div key={i} className="flex items-start gap-3 rounded-lg border border-border bg-white p-4">
                  <f.icon className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-muted-foreground">{f.label}</p>
                    <p className="font-semibold text-sm mt-0.5">{f.value}</p>
                  </div>
                </div>
              ))}
            </div>
            <h2 className="mt-8 font-heading font-bold text-2xl">О проекте</h2>
            <p className="mt-3 text-foreground/80 leading-relaxed max-w-3xl">{project.description}</p>
            <h2 className="mt-8 font-heading font-bold text-2xl">Состав работ</h2>
            <ul className="mt-4 space-y-2.5 max-w-3xl">
              {project.details.map((d, i) => (
                <li key={i} className="flex items-start gap-2.5 text-foreground/80">
                  <Check className="w-5 h-5 text-accent shrink-0 mt-0.5" /> {d}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:sticky lg:top-24 rounded-xl border border-border bg-white p-6">
            <p className="font-heading font-bold text-lg">Нужно похожее здание?</p>
            <p className="text-sm text-muted-foreground mt-1 mb-4">
              Рассчитаем стоимость аналогичного объекта под вашу площадку.
            </p>
            <LeadForm variant="compact" source={`project_${project.id}`} product={project.category} submitLabel="Рассчитать похожий проект" />
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <Portfolio projects={related} title="Похожие объекты" subtitle="" showFilters={false} limit={3} bg="bg-secondary/60" />
      )}
    </>
  );
}
