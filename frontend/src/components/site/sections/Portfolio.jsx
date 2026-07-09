import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MapPin, Ruler, CalendarClock } from "lucide-react";
import { CATEGORY_IMAGES, CATEGORY_NAMES } from "@/data/company";
import { SectionHeader } from "@/components/site/sections/Shared";

export function ProjectCard({ project }) {
  return (
    <Link
      to={`/obekty/${project.id}/`}
      className="group rounded-lg overflow-hidden bg-white border border-border hover:shadow-xl transition-all duration-300"
      data-testid={`project-card-${project.id}`}
    >
      <div className="relative h-44 overflow-hidden">
        <img
          src={CATEGORY_IMAGES[project.category] || "/img/cat-angary.svg"}
          alt={project.title}
          loading="lazy"
          width="800"
          height="600"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-primary/85 text-white text-xs font-semibold">
          {CATEGORY_NAMES[project.category] || project.category}
        </span>
        <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded bg-accent text-white text-xs font-bold">{project.area}</span>
      </div>
      <div className="p-5">
        <h3 className="font-heading font-bold text-base group-hover:text-accent transition-colors">{project.title}</h3>
        <ul className="mt-3 space-y-1.5 text-xs text-muted-foreground">
          <li className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-accent" /> {project.location}, {project.year}
          </li>
          <li className="flex items-center gap-1.5">
            <Ruler className="w-3.5 h-3.5 text-accent" /> {project.size}
          </li>
          <li className="flex items-center gap-1.5">
            <CalendarClock className="w-3.5 h-3.5 text-accent" /> срок: {project.term}
          </li>
        </ul>
        <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
          Подробнее <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

export default function Portfolio({
  projects,
  title = "Реализованные объекты",
  subtitle = "Более 500 зданий построено с 2011 года — вот некоторые из недавних.",
  category = null,
  limit = 6,
  showFilters = true,
  bg = "bg-background",
}) {
  const [filter, setFilter] = useState(category || "all");
  const categories = useMemo(() => {
    const used = [...new Set(projects.map((p) => p.category))];
    return used.map((c) => ({ id: c, name: CATEGORY_NAMES[c] || c }));
  }, [projects]);

  const filtered = useMemo(() => {
    const list = filter === "all" ? projects : projects.filter((p) => p.category === filter);
    return limit ? list.slice(0, limit) : list;
  }, [projects, filter, limit]);

  if (!projects || !projects.length) return null;

  return (
    <section className={`section ${bg}`} id="portfolio">
      <div className="container-site">
        <SectionHeader title={title} subtitle={subtitle} />
        {showFilters && (
          <div className="mt-7 flex flex-wrap gap-2">
            {[{ id: "all", name: "Все объекты" }, ...categories].map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setFilter(c.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
                  filter === c.id
                    ? "bg-primary text-white border-primary"
                    : "bg-white text-foreground/70 border-border hover:border-primary/40"
                }`}
                data-testid={`portfolio-filter-${c.id}`}
              >
                {c.name}
              </button>
            ))}
          </div>
        )}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
        {limit && projects.length > limit && (
          <div className="mt-8 text-center">
            <Link
              to="/obekty/"
              className="inline-flex items-center gap-2 font-semibold text-accent hover:underline"
            >
              Все реализованные объекты <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
