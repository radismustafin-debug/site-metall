import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

// items: [{ title, path }] — последний элемент считается текущей страницей.
export default function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Хлебные крошки" className="text-sm text-muted-foreground">
      <ol className="flex flex-wrap items-center gap-1">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={item.path} className="flex items-center gap-1">
              {last ? (
                <span className="text-foreground/70">{item.title}</span>
              ) : (
                <Link to={item.path} className="hover:text-accent transition-colors">
                  {item.title}
                </Link>
              )}
              {!last && <ChevronRight className="w-3.5 h-3.5" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
