import React from "react";
import Seo from "@/components/site/Seo";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import Portfolio from "@/components/site/sections/Portfolio";
import { PROJECTS } from "@/data/projects";
import { breadcrumbLd } from "@/lib/seo";
import { FinalCta } from "@/components/site/sections/HomeSections";

export default function ObjectsPage() {
  const crumbs = [
    { title: "Главная", path: "/" },
    { title: "Реализованные объекты", path: "/obekty/" },
  ];

  return (
    <>
      <Seo
        title="Реализованные объекты — портфолио зданий из металлоконструкций"
        description="Портфолио построенных зданий из сварных металлоконструкций: ангары, склады, цеха, торговые центры, СТО и сельхозобъекты по всей России. Площади, сроки, комплектация."
        path="/obekty/"
        jsonLd={[breadcrumbLd(crumbs)]}
      />
      <section className="bg-primary text-white">
        <div className="container-site py-10 md:py-14">
          <Breadcrumbs items={crumbs} />
          <h1 className="mt-6 font-heading font-extrabold text-3xl md:text-[42px]">Реализованные объекты</h1>
          <p className="mt-4 text-lg text-white/80 max-w-2xl">
            500+ зданий построено с 2011 года. Ниже — примеры проектов с площадью, сроками и составом работ.
          </p>
        </div>
      </section>
      <Portfolio projects={PROJECTS} title="Портфолио" subtitle="Фильтруйте по типу здания." limit={null} />
      <FinalCta source="objects_final" />
    </>
  );
}
