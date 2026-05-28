import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, RotateCcw } from "lucide-react";
import { useApp } from "../context/AppContext";
import { t } from "../i18n";

/*
  AnimatedDemo
  Props:
    spec = {
      mode: "sort" | "filter" | "addcol" | "transform",
      headers: string[],
      before: 2D array (without headers),
      after?: 2D array (without headers),  // for addcol / transform
      sortCol?, sortDir?,                  // for sort
      filterCol?, keepValue?               // for filter
    }
*/
export default function AnimatedDemo({ spec }) {
  const { lang } = useApp();
  const [playing, setPlaying] = useState(false);
  const [step, setStep] = useState(0); // 0 = before, animations advance step

  const computed = useMemo(() => {
    const beforeRows = spec.before.map((row, i) => ({
      id: `row-${i}`,
      cells: row,
      hidden: false,
    }));
    let afterRows = beforeRows;
    let headers = [...spec.headers];

    if (spec.mode === "sort") {
      const sorted = [...beforeRows].sort((a, b) => {
        const va = a.cells[spec.sortCol];
        const vb = b.cells[spec.sortCol];
        const na = Number(va);
        const nb = Number(vb);
        const useNum = !Number.isNaN(na) && !Number.isNaN(nb);
        const cmp = useNum
          ? na - nb
          : String(va).localeCompare(String(vb));
        return spec.sortDir === "desc" ? -cmp : cmp;
      });
      afterRows = sorted;
    } else if (spec.mode === "filter") {
      afterRows = beforeRows.map((r) => ({
        ...r,
        hidden: r.cells[spec.filterCol] !== spec.keepValue,
      }));
    } else if (spec.mode === "addcol" || spec.mode === "transform") {
      headers = [...spec.headers, ...(spec.addHeader ? [spec.addHeader] : [])];
      afterRows = (spec.after || spec.before).map((row, i) => ({
        id: `row-${i}`,
        cells: row,
        hidden: false,
      }));
    }
    return { beforeRows, afterRows, headers };
  }, [spec]);

  // playback effect: step 0 = before. step 1 = animating. step 2 = after.
  useEffect(() => {
    if (!playing) return;
    setStep(1);
    const tm = setTimeout(() => setStep(2), 900);
    const tm2 = setTimeout(() => {
      setPlaying(false);
    }, 1700);
    return () => {
      clearTimeout(tm);
      clearTimeout(tm2);
    };
  }, [playing]);

  const reset = () => {
    setPlaying(false);
    setStep(0);
  };

  const showAfter = step >= 2;
  const rows = showAfter ? computed.afterRows : computed.beforeRows;
  const displayHeaders = showAfter ? computed.headers : spec.headers;

  return (
    <div data-testid="animated-demo" className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              if (step >= 2) reset();
              else setPlaying(true);
            }}
            data-testid="animated-demo-play"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#4A6B53] text-white text-sm font-semibold btn-lift hover:bg-[#3D5945] shadow-soft"
          >
            <Play size={13} fill="currentColor" />
            {step >= 2 ? t(lang, "replay") : t(lang, "apply")}
          </button>
          <button
            onClick={reset}
            data-testid="animated-demo-reset"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full border border-[#E5E1D8] bg-white text-[#47514B] text-xs font-medium btn-lift hover:border-[#A5C2AE]"
          >
            <RotateCcw size={12} /> {t(lang, "reset")}
          </button>
        </div>
        <div className="text-[11px] uppercase tracking-[0.18em] text-[#6C7A71]">
          {step === 0 ? t(lang, "before") : step === 2 ? t(lang, "after") : "…"}
        </div>
      </div>

      <div className="rounded-xl border border-[#E5E1D8] bg-white overflow-hidden">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr>
              {displayHeaders.map((h, i) => {
                const newCol = showAfter && i >= spec.headers.length;
                return (
                  <motion.th
                    key={h + i}
                    initial={newCol ? { opacity: 0, width: 0 } : false}
                    animate={newCol ? { opacity: 1, width: "auto" } : {}}
                    transition={{ duration: 0.5 }}
                    className={[
                      "border border-[#ECE8DE] bg-[#FBF9F3] px-3 py-2 font-semibold text-left text-[#1B211E]",
                      newCol ? "bg-[#E8F0EA]" : "",
                    ].join(" ")}
                  >
                    {h}
                  </motion.th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            <AnimatePresence initial={false}>
              {rows.map((row, ri) => (
                <motion.tr
                  key={row.id}
                  layout
                  transition={{ duration: 0.55, ease: [0.2, 0.7, 0.2, 1] }}
                  initial={{ opacity: 1 }}
                  animate={{
                    opacity: row.hidden ? 0.18 : 1,
                    filter: row.hidden ? "grayscale(60%)" : "none",
                  }}
                  className={row.hidden ? "" : ""}
                  data-testid={`animated-row-${ri}`}
                >
                  {row.cells.map((c, ci) => {
                    const newCell =
                      showAfter &&
                      (spec.mode === "addcol" || spec.mode === "transform") &&
                      ci >= spec.headers.length;
                    return (
                      <motion.td
                        key={ci}
                        initial={newCell ? { opacity: 0 } : false}
                        animate={newCell ? { opacity: 1 } : {}}
                        transition={{ duration: 0.5, delay: 0.2 + ri * 0.05 }}
                        className={[
                          "border border-[#ECE8DE] px-3 py-1.5",
                          newCell ? "bg-[#F4F9F5] text-[#3D5945] font-mono" : "text-[#47514B]",
                          showAfter && spec.mode === "filter" && row.hidden ? "line-through" : "",
                        ].join(" ")}
                      >
                        {String(c ?? "")}
                      </motion.td>
                    );
                  })}
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>

      <p className="text-xs text-[#6C7A71]">
        {spec[lang]}
      </p>
    </div>
  );
}
