import React, { useMemo, useState } from "react";
import { useApp } from "../context/AppContext";
import { t } from "../i18n";
import { glossary } from "../data/content";
import { Search } from "lucide-react";

export default function Glossary() {
  const { lang } = useApp();
  const [q, setQ] = useState("");

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return glossary;
    return glossary.filter(
      (g) =>
        g.term[lang].toLowerCase().includes(needle) ||
        g.def[lang].toLowerCase().includes(needle)
    );
  }, [q, lang]);

  return (
    <div className="mx-auto w-full max-w-[1100px] px-8 pt-12 pb-20" data-testid="glossary-page">
      <div className="label-eyebrow text-[#3D5945]">{t(lang, "nav_glossary")}</div>
      <h1 className="font-display text-4xl font-extrabold tracking-tight text-[#1B211E] mt-3">
        {t(lang, "glossary_title")}
      </h1>
      <p className="text-[#47514B] mt-2">{t(lang, "glossary_sub")}</p>

      <div className="mt-8 relative max-w-md">
        <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6C7A71]" />
        <input
          data-testid="glossary-search-input"
          type="text"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={t(lang, "search_placeholder")}
          className="w-full pl-10 pr-4 py-3 rounded-full bg-white border border-[#E5E1D8] text-sm text-[#1B211E] focus:outline-none focus:border-[#A5C2AE] focus:ring-2 focus:ring-[#E8F0EA]"
        />
      </div>

      <div className="mt-10 grid grid-cols-2 gap-4">
        {results.length === 0 ? (
          <div className="col-span-2 text-center text-sm text-[#6C7A71] py-12">
            {t(lang, "no_results")}
          </div>
        ) : (
          results.map((g, i) => (
            <div
              key={i}
              className="rounded-xl border border-[#E5E1D8] bg-white p-5 btn-lift hover:border-[#A5C2AE]"
              data-testid={`glossary-item-${i}`}
            >
              <div className="font-display font-bold text-[#1B211E]">
                {g.term[lang]}
              </div>
              <div className="text-sm text-[#47514B] mt-1.5 leading-relaxed">
                {g.def[lang]}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
