import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Check, Lock, Play } from "lucide-react";
import { useApp } from "../context/AppContext";
import { t } from "../i18n";
import { lessons } from "../data/content";

// Curved SVG progression map across all levels.
export default function ProgressMap() {
  const { lang, completed } = useApp();

  // Determine first non-completed lesson => "current".
  let currentIdx = lessons.findIndex((l) => !completed[l.id]);
  if (currentIdx === -1) currentIdx = lessons.length - 1;

  return (
    <div className="space-y-12" data-testid="progress-map">
      {[1, 2, 3, 4].map((lvl) => {
        const subset = lessons.filter((l) => l.level === lvl);
        return (
          <section key={lvl} data-testid={`level-${lvl}-section`}>
            <div className="flex items-end justify-between mb-5">
              <div>
                <div className="label-eyebrow text-[#3D5945]">
                  {t(lang, "level")} {String(lvl).padStart(2, "0")}
                </div>
                <h3 className="font-display text-2xl font-bold text-[#1B211E] mt-1">
                  {t(lang, `levels.${lvl}`)}
                </h3>
                <p className="text-sm text-[#47514B] mt-1">
                  {t(lang, `level_sub.${lvl}`)}
                </p>
              </div>
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#6C7A71]">
                {subset.filter((s) => completed[s.id]).length}/{subset.length}
              </span>
            </div>

            <div className="grid grid-cols-12 gap-4 items-stretch">
              {subset.map((lesson, i) => {
                const isDone = !!completed[lesson.id];
                const isCurrent = lessons.indexOf(lesson) === currentIdx;
                return (
                  <motion.div
                    key={lesson.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="col-span-4"
                  >
                    <Link
                      to={`/lesson/${lesson.id}`}
                      data-testid={`lesson-card-${lesson.id}`}
                      className={[
                        "block group relative h-full rounded-2xl border p-5 btn-lift bg-white",
                        isDone
                          ? "border-[#A5C2AE] bg-[#F4F9F5]"
                          : isCurrent
                          ? "border-[#D97A62] shadow-soft"
                          : "border-[#E5E1D8] hover:border-[#A5C2AE]",
                      ].join(" ")}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div
                          className={[
                            "h-9 w-9 rounded-full flex items-center justify-center border",
                            isDone
                              ? "bg-[#4A6B53] border-[#4A6B53] text-white"
                              : isCurrent
                              ? "bg-white border-[#D97A62] text-[#D97A62]"
                              : "bg-white border-[#E5E1D8] text-[#6C7A71]",
                          ].join(" ")}
                        >
                          {isDone ? <Check size={16} /> : <Play size={14} fill="currentColor" />}
                        </div>
                        <span className="text-[10px] uppercase tracking-[0.18em] text-[#6C7A71]">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <div className="font-display font-semibold text-[15px] text-[#1B211E] leading-snug">
                        {lesson.title[lang]}
                      </div>
                      <div className="mt-3 flex items-center justify-between text-[11px] text-[#6C7A71]">
                        <span>{lesson.duration} min</span>
                        <span
                          className={[
                            "px-2 py-0.5 rounded-full",
                            isDone
                              ? "bg-[#E8F0EA] text-[#3D5945]"
                              : isCurrent
                              ? "bg-[#F8EAE6] text-[#A0543F]"
                              : "bg-[#F3F0E9] text-[#6C7A71]",
                          ].join(" ")}
                        >
                          {isDone
                            ? t(lang, "completed")
                            : isCurrent
                            ? t(lang, "in_progress")
                            : ""}
                        </span>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
