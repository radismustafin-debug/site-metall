import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Clock } from "lucide-react";
import Seo from "@/components/site/Seo";
import { BLOG_POSTS } from "@/data/blog";
import { breadcrumbLd } from "@/lib/seo";
import { formatDate } from "@/lib/format";
import { PageHero } from "@/components/site/sections/Shared";
import { FinalCta } from "@/components/site/sections/HomeSections";

export default function BlogPage() {
  const crumbs = [
    { title: "Главная", path: "/" },
    { title: "Блог", path: "/blog/" },
  ];

  return (
    <>
      <Seo
        title="Блог о строительстве из металлоконструкций — цены, технологии, советы"
        description="Экспертные статьи о строительстве зданий из металлоконструкций: сколько стоит ангар, как выбрать подрядчика, сварные и болтовые соединения, экономия на складе."
        path="/blog/"
        jsonLd={[breadcrumbLd(crumbs)]}
      />
      <PageHero
        crumbs={crumbs}
        title="Блог"
        subtitle="Разбираем цены, технологии и подводные камни строительства из металлоконструкций."
      />
      <section className="section bg-background">
        <div className="container-site grid gap-6 md:grid-cols-2">
          {BLOG_POSTS.map((post) => (
            <Link
              key={post.slug}
              to={`/blog/${post.slug}/`}
              className="group rounded-lg border border-border bg-white p-6 md:p-7 hover:shadow-xl transition-all"
            >
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> {post.readTime}
                </span>
              </div>
              <h2 className="mt-3 font-heading font-bold text-xl leading-snug group-hover:text-accent transition-colors">
                {post.title}
              </h2>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{post.excerpt}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                Читать <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>
      <FinalCta source="blog_final" />
    </>
  );
}
