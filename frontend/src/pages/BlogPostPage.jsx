import React from "react";
import { useParams, Navigate, Link } from "react-router-dom";
import { Clock, ArrowLeft } from "lucide-react";
import Seo from "@/components/site/Seo";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import { BLOG_POSTS } from "@/data/blog";
import { breadcrumbLd, articleLd } from "@/lib/seo";
import { ContentSections, CtaBanner } from "@/components/site/sections/Shared";
import { FinalCta } from "@/components/site/sections/HomeSections";

const formatDate = (iso) => new Date(iso + "T00:00:00").toLocaleDateString("ru-RU", { day: "numeric", month: "long", year: "numeric" });

export default function BlogPostPage() {
  const { slug } = useParams();
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return <Navigate to="/blog/" replace />;

  const crumbs = [
    { title: "Главная", path: "/" },
    { title: "Блог", path: "/blog/" },
    { title: post.title, path: `/blog/${post.slug}/` },
  ];

  return (
    <>
      <Seo
        title={post.seo.title}
        description={post.seo.description}
        path={`/blog/${post.slug}/`}
        jsonLd={[breadcrumbLd(crumbs), articleLd(post)]}
      />
      <section className="bg-primary text-white">
        <div className="container-site py-10 md:py-14">
          <Breadcrumbs items={crumbs.slice(0, 2)} />
          <h1 className="mt-6 font-heading font-extrabold text-3xl md:text-[40px] leading-tight max-w-4xl">{post.title}</h1>
          <div className="mt-4 flex items-center gap-4 text-sm text-white/60">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" /> {post.readTime}
            </span>
          </div>
        </div>
      </section>
      <article className="section bg-background">
        <div className="container-site">
          <p className="max-w-3xl text-lg text-foreground/80 leading-relaxed mb-10">{post.excerpt}</p>
          <ContentSections sections={post.sections} />
          <div className="mt-12 max-w-3xl">
            <CtaBanner
              title="Хотите точную цену под ваш объект? Пришлём расчёт за 1 день"
              buttonLabel="Получить расчёт"
              source={`blog_${post.slug}`}
            />
          </div>
          <Link to="/blog/" className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline">
            <ArrowLeft className="w-4 h-4" /> Все статьи
          </Link>
        </div>
      </article>
      <FinalCta source="blog_post_final" />
    </>
  );
}
