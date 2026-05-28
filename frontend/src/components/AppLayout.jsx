import React from "react";
import { NavLink, Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { t } from "../i18n";
import { GraduationCap, Sparkles, BookOpen, Compass } from "lucide-react";

export default function AppLayout({ children }) {
  const { lang, setLang } = useApp();

  const navItems = [
    { to: "/", label: t(lang, "nav_home"), icon: Sparkles, end: true },
    { to: "/lessons", label: t(lang, "nav_lessons"), icon: GraduationCap },
    { to: "/tour", label: t(lang, "nav_tour"), icon: Compass },
    { to: "/glossary", label: t(lang, "nav_glossary"), icon: BookOpen },
  ];

  return (
    <div className="min-h-screen flex flex-col" data-testid="app-layout">
      <header
        className="sticky top-0 z-40 backdrop-blur-xl bg-[#FDFBF7]/80 border-b border-[#E5E1D8]"
        data-testid="top-header"
      >
        <div className="mx-auto w-full max-w-[1400px] px-8 h-16 flex items-center justify-between">
          <Link
            to="/"
            className="flex items-center gap-2.5"
            data-testid="logo-home-link"
          >
            <div className="h-8 w-8 rounded-xl bg-[#4A6B53] flex items-center justify-center shadow-soft">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <rect x="2" y="2" width="5" height="5" rx="1" fill="#fff" opacity="0.9"/>
                <rect x="9" y="2" width="5" height="5" rx="1" fill="#fff" opacity="0.6"/>
                <rect x="2" y="9" width="5" height="5" rx="1" fill="#fff" opacity="0.6"/>
                <rect x="9" y="9" width="5" height="5" rx="1" fill="#fff" opacity="0.9"/>
              </svg>
            </div>
            <div className="leading-none">
              <div className="font-display font-extrabold tracking-tight text-[15px] text-[#1B211E]">
                Tableo
              </div>
              <div className="text-[10px] tracking-[0.22em] uppercase text-[#6C7A71] mt-0.5">
                {t(lang, "app_tagline")}
              </div>
            </div>
          </Link>

          <nav className="flex items-center gap-1" data-testid="primary-nav">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  data-testid={`nav-${item.to.replace(/\//g, "") || "home"}`}
                  className={({ isActive }) =>
                    [
                      "px-3.5 py-2 rounded-full text-sm font-medium flex items-center gap-1.5 btn-lift",
                      isActive
                        ? "bg-[#E8F0EA] text-[#3D5945]"
                        : "text-[#47514B] hover:bg-[#F3F0E9]",
                    ].join(" ")
                  }
                >
                  <Icon size={15} strokeWidth={2} />
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          <div
            className="flex items-center gap-1 p-1 rounded-full border border-[#E5E1D8] bg-white"
            data-testid="lang-switcher"
          >
            {["fr", "en"].map((code) => (
              <button
                key={code}
                onClick={() => setLang(code)}
                data-testid={`lang-${code}-btn`}
                className={[
                  "text-xs font-semibold uppercase px-2.5 py-1 rounded-full tracking-wider btn-lift",
                  lang === code
                    ? "bg-[#4A6B53] text-white"
                    : "text-[#6C7A71] hover:text-[#1B211E]",
                ].join(" ")}
              >
                {code}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="flex-1" data-testid="page-main">
        {children}
      </main>
    </div>
  );
}
