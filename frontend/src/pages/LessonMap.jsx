import React from "react";
import { Link } from "react-router-dom";
import { RotateCcw } from "lucide-react";
import { useApp } from "../context/AppContext";
import { t } from "../i18n";
import ProgressMap from "../components/ProgressMap";

export default function LessonMap() {
  const { lang, resetProgress, completed } = useApp();
  const total = Object.keys(completed).length;

  return (
    <div className="mx-auto w-full max-w-[1400px] px-8 pt-12 pb-20" data-testid="lesson-map-page">
      <div className="flex items-end justify-between mb-10">
        <div>
          <div className="label-eyebrow text-[#3D5945]">{t(lang, "nav_lessons")}</div>
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-[#1B211E] mt-3">
            {t(lang, "progress_title")}
          </h1>
          <p className="text-[#47514B] mt-2 max-w-xl">{t(lang, "progress_sub")}</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#6C7A71]">
            {total} {t(lang, "completed")}
          </span>
          <button
            data-testid="reset-progress-btn"
            onClick={() => {
              if (window.confirm(t(lang, "confirm_reset"))) resetProgress();
            }}
            className="inline-flex items-center gap-1.5 text-xs px-3 py-2 rounded-full border border-[#E5E1D8] bg-white text-[#47514B] btn-lift hover:border-[#A5C2AE]"
          >
            <RotateCcw size={13} />
            {t(lang, "reset_progress")}
          </button>
        </div>
      </div>

      <ProgressMap />

      <div className="mt-16 flex justify-center">
        <Link
          to="/glossary"
          data-testid="map-go-glossary"
          className="text-sm text-[#3D5945] underline decoration-[#A5C2AE] underline-offset-4 hover:text-[#1B211E]"
        >
          {t(lang, "nav_glossary")} →
        </Link>
      </div>
    </div>
  );
}
