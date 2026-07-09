import React from "react";
import Seo from "@/components/site/Seo";
import Portfolio from "@/components/site/sections/Portfolio";
import { PROJECTS } from "@/data/projects";
import { breadcrumbLd } from "@/lib/seo";
import { PageHero } from "@/components/site/sections/Shared";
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
      <PageHero
        crumbs={crumbs}
        title="Реализованные объекты"
        subtitle="500+ зданий построено с 2011 года. Ниже — примеры проектов с площадью, сроками и составом работ."
      />
      <Portfolio projects={PROJECTS} title="Портфолио" subtitle="Фильтруйте по типу здания." limit={null} />
      <FinalCta source="objects_final" />
    </>
  );
}
