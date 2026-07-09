import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Seo from "@/components/site/Seo";

export default function NotFoundPage() {
  return (
    <>
      <Seo title="Страница не найдена — 404" description="Запрошенная страница не найдена." />
      <section className="section bg-background">
        <div className="container-site text-center py-20">
          <p className="font-heading font-extrabold text-7xl text-primary/15">404</p>
          <h1 className="mt-4 font-heading font-bold text-2xl md:text-3xl">Страница не найдена</h1>
          <p className="mt-3 text-muted-foreground max-w-md mx-auto">
            Возможно, страница переехала или адрес введён с ошибкой. Начните с главной — там всё есть.
          </p>
          <Button asChild className="mt-8 cta-btn h-12 px-8">
            <Link to="/">На главную</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
