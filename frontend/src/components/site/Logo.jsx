import React from "react";
import { Link } from "react-router-dom";
import { COMPANY } from "@/data/company";

export default function Logo({ dark = false }) {
  return (
    <Link to="/" className="flex items-center gap-2.5 shrink-0" aria-label={`${COMPANY.name} — на главную`}>
      <svg width="38" height="38" viewBox="0 0 64 64" aria-hidden="true">
        <rect width="64" height="64" rx="12" fill={dark ? "#37474f" : "#263238"} />
        <path d="M12 46 V28 L32 16 L52 28 V46" fill="none" stroke="#eceff1" strokeWidth="5" strokeLinejoin="round" />
        <path d="M26 46 V34 h12 v12" fill="none" stroke="#ff6f00" strokeWidth="5" strokeLinejoin="round" />
      </svg>
      <span className="leading-tight">
        <span className={`block font-heading font-extrabold text-lg tracking-tight ${dark ? "text-white" : "text-primary"}`}>
          Сталь<span className="text-accent">Каркас</span>
        </span>
        <span className={`block text-[11px] ${dark ? "text-white/60" : "text-muted-foreground"}`}>
          здания из металлоконструкций
        </span>
      </span>
    </Link>
  );
}
