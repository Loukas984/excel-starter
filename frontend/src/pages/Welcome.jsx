import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Compass, GraduationCap, SkipForward } from "lucide-react";
import { useApp } from "../context/AppContext";
import { t } from "../i18n";

export default function Welcome() {
  const { lang } = useApp();

  return (
    <div className="relative min-h-[calc(100vh-64px)] bg-grain" data-testid="welcome-page">
      <div className="mx-auto w-full max-w-[1400px] px-8 pt-20 pb-24 grid grid-cols-12 gap-12">
        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="col-span-7"
        >
          <div className="label-eyebrow text-[#3D5945]">
            {t(lang, "welcome_eyebrow")}
          </div>
          <h1 className="font-display mt-4 text-5xl xl:text-6xl font-extrabold tracking-tight text-[#1B211E] leading-[1.02]">
            {t(lang, "welcome_title")}
          </h1>
          <p className="mt-6 text-lg text-[#47514B] max-w-xl leading-relaxed">
            {t(lang, "welcome_sub")}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Link
              to="/tour"
              data-testid="cta-tour-btn"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#4A6B53] text-white font-semibold text-sm btn-lift hover:bg-[#3D5945] shadow-soft"
            >
              <Compass size={16} />
              {t(lang, "cta_tour")}
              <ArrowRight size={15} />
            </Link>
            <Link
              to="/lessons"
              data-testid="cta-lessons-btn"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#E5E1D8] bg-white text-[#1B211E] font-semibold text-sm btn-lift hover:border-[#A5C2AE]"
            >
              <GraduationCap size={16} />
              {t(lang, "cta_start")}
            </Link>
            <Link
              to="/lessons"
              data-testid="cta-skip-btn"
              className="inline-flex items-center gap-2 px-3 py-3 text-[#6C7A71] font-medium text-sm btn-lift hover:text-[#1B211E]"
            >
              <SkipForward size={15} />
              {t(lang, "cta_skip")}
            </Link>
          </div>

          <ul className="mt-14 grid grid-cols-3 gap-4 max-w-2xl">
            {[
              t(lang, "welcome_micro_1"),
              t(lang, "welcome_micro_2"),
              t(lang, "welcome_micro_3"),
            ].map((text, i) => (
              <li
                key={i}
                className="rounded-xl border border-[#E5E1D8] bg-white px-4 py-3 text-sm text-[#47514B]"
                data-testid={`welcome-feature-${i}`}
              >
                <span className="block h-1 w-6 bg-[#4A6B53] rounded-full mb-2.5" />
                {text}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* RIGHT visual mock */}
        <motion.div
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="col-span-5"
        >
          <div className="rounded-2xl overflow-hidden border border-[#E5E1D8] bg-white shadow-lift">
            {/* Window chrome */}
            <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-[#E5E1D8] bg-[#F7F4EC]">
              <span className="h-2.5 w-2.5 rounded-full bg-[#D97A62]/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#E5C56B]/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#9DBFA4]" />
              <div className="ml-3 text-[11px] text-[#6C7A71] font-mono">classeur.xlsx</div>
            </div>
            {/* Mini grid */}
            <div className="p-4">
              <div className="flex items-center gap-1 mb-3">
                {["Accueil","Insertion","Mise en page","Formules","Données"].map((tab,i)=>(
                  <span key={i} className={`text-[11px] px-2 py-1 rounded-md ${i===0?"bg-[#E8F0EA] text-[#3D5945]":"text-[#6C7A71]"}`}>{tab}</span>
                ))}
              </div>
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr>
                    {["","A","B","C","D"].map((h,i)=>(
                      <th key={i} className={`border border-[#ECE8DE] bg-[#F7F4EC] text-[#6C7A71] font-semibold px-2 py-1 ${i===0?"w-7":""}`}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Produit","Prix","Qté","Total"],
                    ["Pomme","1.20","3","3.60"],
                    ["Poire","1.50","2","3.00"],
                    ["Banane","0.90","5","4.50"],
                    ["","","","Total"],
                    ["","","","11.10"],
                  ].map((row,ri)=>(
                    <tr key={ri}>
                      <td className="border border-[#ECE8DE] bg-[#F7F4EC] text-[#6C7A71] text-center font-semibold px-1">{ri+1}</td>
                      {row.map((cell,ci)=>(
                        <td key={ci} className={`border border-[#ECE8DE] px-2 py-1 ${ri===0?"font-semibold bg-[#FBF9F3]":""} ${ri===4||ri===5?"bg-[#F4F9F5]":""}`}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {/* Status bar */}
            <div className="flex items-center justify-between px-4 py-2 border-t border-[#E5E1D8] bg-[#FBF9F3] text-[10px] text-[#6C7A71] font-mono">
              <span>Feuil1 • Feuil2 • +</span>
              <span>Somme: 11.10</span>
            </div>
          </div>
          <p className="mt-4 text-xs text-[#6C7A71] text-center font-mono">
            preview · {t(lang, "app_name")}
          </p>
        </motion.div>
      </div>
    </div>
  );
}
