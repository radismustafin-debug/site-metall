import { useEffect } from "react";
import { COMPANY } from "@/data/company";

// Управление title/description/canonical и JSON-LD без сторонних библиотек.
export default function Seo({ title, description, path, jsonLd }) {
  const jsonLdKey = JSON.stringify(jsonLd || null);

  useEffect(() => {
    document.title = title || COMPANY.name;

    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", description || "");

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", COMPANY.siteUrl + (path || window.location.pathname));

    const list = Array.isArray(jsonLd) ? jsonLd : jsonLd ? [jsonLd] : [];
    const scripts = list.filter(Boolean).map((obj) => {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.text = JSON.stringify(obj);
      document.head.appendChild(script);
      return script;
    });
    return () => scripts.forEach((s) => s.remove());
    // jsonLd намеренно представлен в зависимостях строковым ключом jsonLdKey:
    // страницы передают инлайн-объекты, и сравнение по значению избегает
    // повторного монтирования скриптов на каждый рендер.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [title, description, path, jsonLdKey]);

  return null;
}
