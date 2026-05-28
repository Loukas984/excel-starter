import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, X, GraduationCap } from "lucide-react";
import { useApp } from "../context/AppContext";
import { t } from "../i18n";
import { tourSteps } from "../data/content";

// Positions of beacons on the mock Excel window.
// Coords are percentages relative to the mock container.
const BEACON_POS = {
  ribbon: { top: "8%", left: "50%" },
  tabs: { top: "4%", left: "22%" },
  namebox: { top: "18%", left: "8%" },
  formulabar: { top: "18%", left: "55%" },
  headers: { top: "30%", left: "30%" },
  cells: { top: "55%", left: "55%" },
  sheets: { top: "92%", left: "12%" },
  statusbar: { top: "92%", left: "60%" },
};

export default function Tour() {
  const { lang, setTourSeen } = useApp();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);

  const current = tourSteps[step];

  const next = () => {
    if (step + 1 >= tourSteps.length) {
      setDone(true);
      setTourSeen(true);
    } else setStep(step + 1);
  };
  const prev = () => setStep(Math.max(0, step - 1));
  const finish = () => {
    setTourSeen(true);
    navigate("/lessons");
  };

  return (
    <div className="mx-auto w-full max-w-[1400px] px-8 pt-10 pb-20" data-testid="tour-page">
      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="label-eyebrow text-[#3D5945]">{t(lang, "interface_tour")}</div>
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#1B211E] mt-2">
            {t(lang, "nav_tour")}
          </h1>
        </div>
        <Link
          to="/lessons"
          data-testid="tour-skip-btn"
          className="inline-flex items-center gap-1.5 text-sm text-[#6C7A71] hover:text-[#1B211E] btn-lift"
        >
          {t(lang, "skip")}
          <X size={14} />
        </Link>
      </div>

      <div className="grid grid-cols-12 gap-8">
        {/* Mock Excel */}
        <div className="col-span-8 relative">
          <div className="relative rounded-2xl border border-[#E5E1D8] bg-white shadow-soft overflow-hidden">
            {/* Tabs (header row) */}
            <div
              className="flex items-center gap-2 px-4 py-2.5 border-b border-[#E5E1D8] bg-[#F7F4EC] relative"
              data-tour-zone="tabs"
            >
              {["Fichier","Accueil","Insertion","Mise en page","Formules","Données","Affichage"].map((tab,i)=>(
                <span key={i} className={`text-[12px] px-2.5 py-1 rounded-md ${i===1?"bg-[#E8F0EA] text-[#3D5945] font-semibold":"text-[#6C7A71]"}`}>{tab}</span>
              ))}
            </div>
            {/* Ribbon */}
            <div className="flex items-center gap-4 px-4 py-3 border-b border-[#E5E1D8]" data-tour-zone="ribbon">
              {["B","I","U","Σ","%","Aa","↧"].map((g,i)=>(
                <span key={i} className="h-7 w-7 rounded-md border border-[#E5E1D8] bg-white text-xs flex items-center justify-center text-[#47514B] font-semibold">{g}</span>
              ))}
              <div className="h-7 px-3 rounded-md border border-[#E5E1D8] bg-white text-xs flex items-center text-[#47514B]">Calibri 11</div>
            </div>
            {/* Name box + formula bar */}
            <div className="flex items-stretch border-b border-[#E5E1D8]">
              <div className="w-28 px-3 py-2 text-xs font-mono text-[#1B211E] bg-[#F7F4EC] border-r border-[#E5E1D8]" data-tour-zone="namebox">
                A1
              </div>
              <div className="flex-1 px-3 py-2 text-xs text-[#47514B] font-mono" data-tour-zone="formulabar">
                = Produit
              </div>
            </div>
            {/* Grid */}
            <div data-tour-zone="cells" className="relative">
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr data-tour-zone="headers">
                    {["","A","B","C","D","E","F"].map((h,i)=>(
                      <th key={i} className={`border border-[#ECE8DE] bg-[#F7F4EC] text-[#6C7A71] font-semibold py-1.5 ${i===0?"w-8":""}`}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Produit","Prix","Qté","Total","",""],
                    ["Pomme","1.20","3","3.60","",""],
                    ["Poire","1.50","2","3.00","",""],
                    ["Banane","0.90","5","4.50","",""],
                    ["","","","","",""],
                    ["","","","","",""],
                    ["","","","Total","11.10",""],
                    ["","","","","",""],
                  ].map((row,ri)=>(
                    <tr key={ri}>
                      <td className="border border-[#ECE8DE] bg-[#F7F4EC] text-[#6C7A71] text-center font-semibold">{ri+1}</td>
                      {row.map((cell,ci)=>(
                        <td key={ci} className={`border border-[#ECE8DE] px-2 py-1.5 ${ri===0?"font-semibold bg-[#FBF9F3]":""}`}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {/* Sheets */}
            <div className="flex items-center justify-between px-4 py-2 border-t border-[#E5E1D8] bg-[#FBF9F3]">
              <div className="flex items-center gap-3 text-[11px] font-mono" data-tour-zone="sheets">
                <span className="px-2 py-1 rounded-md bg-white border border-[#E5E1D8] text-[#1B211E]">Feuil1</span>
                <span className="text-[#6C7A71]">Feuil2</span>
                <span className="text-[#6C7A71]">+</span>
              </div>
              <div className="text-[11px] font-mono text-[#6C7A71]" data-tour-zone="statusbar">
                Somme: 11.10 · Moyenne: 2.78
              </div>
            </div>

            {/* Beacons */}
            {!done && tourSteps.map((s, idx) => {
              const pos = BEACON_POS[s.id];
              if (!pos) return null;
              const active = idx === step;
              return (
                <button
                  key={s.id}
                  onClick={() => setStep(idx)}
                  data-testid={`beacon-${s.id}`}
                  style={{ top: pos.top, left: pos.left }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-10"
                  aria-label={s.title[lang]}
                >
                  <div className={active ? "beacon-dot" : "beacon-dot opacity-50"} />
                </button>
              );
            })}
          </div>
        </div>

        {/* Side panel */}
        <div className="col-span-4">
          <AnimatePresence mode="wait">
            {done ? (
              <motion.div
                key="done"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="rounded-2xl border border-[#E5E1D8] bg-white p-6 shadow-soft"
                data-testid="tour-done-panel"
              >
                <div className="label-eyebrow text-[#3D5945]">{t(lang, "tour_done")}</div>
                <h3 className="font-display text-2xl font-bold mt-2 text-[#1B211E]">
                  {t(lang, "tour_done_sub")}
                </h3>
                <button
                  onClick={finish}
                  data-testid="tour-go-lessons-btn"
                  className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#4A6B53] text-white font-semibold text-sm btn-lift hover:bg-[#3D5945]"
                >
                  <GraduationCap size={15} />
                  {t(lang, "go_lessons")}
                </button>
              </motion.div>
            ) : (
              <motion.div
                key={`step-${step}`}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.3 }}
                className="rounded-2xl border border-[#E5E1D8] bg-white p-6 shadow-soft sticky top-24"
                data-testid="tour-step-panel"
              >
                <div className="flex items-center justify-between">
                  <span className="label-eyebrow text-[#3D5945]">
                    {t(lang, "tour_step")} {step + 1} {t(lang, "of")} {tourSteps.length}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-bold mt-2 text-[#1B211E]">
                  {current.title[lang]}
                </h3>
                <p className="text-[#47514B] mt-3 leading-relaxed">
                  {current.body[lang]}
                </p>

                <div className="mt-6 flex items-center justify-between">
                  <button
                    onClick={prev}
                    disabled={step === 0}
                    data-testid="tour-prev-btn"
                    className="inline-flex items-center gap-1.5 text-sm text-[#47514B] disabled:opacity-30 btn-lift"
                  >
                    <ArrowLeft size={14} /> {t(lang, "prev")}
                  </button>
                  <button
                    onClick={next}
                    data-testid="tour-next-btn"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#4A6B53] text-white font-semibold text-sm btn-lift hover:bg-[#3D5945]"
                  >
                    {t(lang, "next")} <ArrowRight size={14} />
                  </button>
                </div>

                {/* Step indicators */}
                <div className="mt-6 flex gap-1.5">
                  {tourSteps.map((_, i) => (
                    <span
                      key={i}
                      className={`h-1 rounded-full transition-all ${
                        i === step ? "w-8 bg-[#4A6B53]" : "w-4 bg-[#E5E1D8]"
                      }`}
                    />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
