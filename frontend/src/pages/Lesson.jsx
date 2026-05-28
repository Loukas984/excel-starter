import React, { useMemo, useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, RefreshCcw, Sparkles, Bold } from "lucide-react";
import { useApp } from "../context/AppContext";
import { t } from "../i18n";
import { getLessonById, nextLessonAfter } from "../data/content";
import ExcelSim from "../components/ExcelSim";
import BeforeAfter from "../components/BeforeAfter";
import AnimatedDemo from "../components/AnimatedDemo";
import SortFilterTable from "../components/SortFilterTable";

const STEPS = ["intro", "demo", "explain", "observe", "practice", "summary"];

export default function Lesson() {
  const { id } = useParams();
  const { lang, markCompleted } = useApp();
  const navigate = useNavigate();
  const lesson = getLessonById(id);

  const [stepIdx, setStepIdx] = useState(0);
  const [data, setData] = useState(() =>
    lesson ? lesson.practice.initialData.map((r) => [...r]) : []
  );
  const [boldRow0, setBoldRow0] = useState(false);
  const [sortState, setSortState] = useState(null);
  const [filterValues, setFilterValues] = useState(() => {
    if (!lesson) return [];
    if (lesson.practice.type === "filter") {
      const set = new Set(
        (lesson.practice.initialData || []).map(
          (r) => r[lesson.practice.filterCol]
        )
      );
      return Array.from(set);
    }
    return [];
  });
  const [feedback, setFeedback] = useState(null); // 'ok' | 'ko' | null

  useEffect(() => {
    if (!lesson) return;
    setStepIdx(0);
    setData(lesson.practice.initialData.map((r) => [...r]));
    setBoldRow0(false);
    setSortState(null);
    if (lesson.practice.type === "filter") {
      const set = new Set(
        (lesson.practice.initialData || []).map(
          (r) => r[lesson.practice.filterCol]
        )
      );
      setFilterValues(Array.from(set));
    } else {
      setFilterValues([]);
    }
    setFeedback(null);
    window.scrollTo(0, 0);
  }, [id]);

  if (!lesson) {
    return (
      <div className="mx-auto max-w-3xl px-8 py-20 text-center">
        <p className="text-[#47514B]">Lesson not found.</p>
        <Link to="/lessons" className="text-[#3D5945] underline mt-4 inline-block">
          ← Back
        </Link>
      </div>
    );
  }

  const stepKey = STEPS[stepIdx];
  const isPractice = stepKey === "practice";

  const goNext = () => {
    if (stepIdx + 1 >= STEPS.length) return;
    setStepIdx(stepIdx + 1);
  };
  const goPrev = () => setStepIdx(Math.max(0, stepIdx - 1));

  const verify = () => {
    let ok = false;
    if (lesson.practice.type === "format") {
      ok = lesson.practice.formatTarget === "row0-bold" && boldRow0;
    } else if (lesson.practice.type === "sort") {
      ok =
        sortState &&
        sortState.col === lesson.practice.sortCol &&
        sortState.dir === lesson.practice.sortDir;
    } else if (lesson.practice.type === "filter") {
      const target = [...lesson.practice.target].sort();
      const current = [...filterValues].map(String).sort();
      ok =
        target.length === current.length &&
        target.every((v, i) => String(v) === current[i]);
    } else {
      ok = lesson.practice.validate ? lesson.practice.validate(data) : true;
    }
    setFeedback(ok ? "ok" : "ko");
  };

  const finish = () => {
    markCompleted(lesson.id);
    const nxt = nextLessonAfter(lesson.id);
    if (nxt) navigate(`/lesson/${nxt.id}`);
    else navigate("/lessons");
  };

  return (
    <div className="h-[calc(100vh-64px)] grid grid-cols-12" data-testid={`lesson-page-${lesson.id}`}>
      {/* LEFT pane */}
      <div className="col-span-5 xl:col-span-4 h-full overflow-y-auto border-r border-[#E5E1D8] bg-[#FDFBF7]">
        <div className="px-8 pt-8 pb-6">
          <Link
            to="/lessons"
            data-testid="lesson-back-link"
            className="inline-flex items-center gap-1.5 text-xs text-[#6C7A71] hover:text-[#1B211E] btn-lift"
          >
            <ArrowLeft size={13} /> {t(lang, "back_to_map")}
          </Link>
          <div className="mt-6 flex items-center gap-3 text-[11px]">
            <span className="px-2 py-1 rounded-full bg-[#E8F0EA] text-[#3D5945] uppercase tracking-wider font-semibold">
              {t(lang, "level")} {lesson.level}
            </span>
            <span className="text-[#6C7A71]">{lesson.duration} min</span>
          </div>
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#1B211E] mt-3">
            {lesson.title[lang]}
          </h1>

          {/* Step indicator */}
          <div className="mt-8 flex items-center gap-1.5">
            {STEPS.map((s, i) => (
              <button
                key={s}
                onClick={() => setStepIdx(i)}
                data-testid={`step-pill-${s}`}
                className={`text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full font-semibold transition-colors ${
                  i === stepIdx
                    ? "bg-[#1B211E] text-white"
                    : i < stepIdx
                    ? "bg-[#E8F0EA] text-[#3D5945]"
                    : "bg-white text-[#6C7A71] border border-[#E5E1D8]"
                }`}
              >
                {t(lang, `lesson_step_${s}`)}
              </button>
            ))}
          </div>

          {/* Step content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={stepKey}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="mt-10"
            >
              {stepKey === "intro" && (
                <div>
                  <div className="label-eyebrow text-[#3D5945] mb-2">{t(lang, "lesson_step_intro")}</div>
                  <p className="text-lg text-[#1B211E] leading-relaxed">{lesson.intro[lang]}</p>
                </div>
              )}

              {stepKey === "demo" && (
                <div>
                  <div className="label-eyebrow text-[#3D5945] mb-2">{t(lang, "lesson_step_demo")}</div>
                  <p className="text-[#47514B]">{lesson.demo[lang]}</p>
                </div>
              )}

              {stepKey === "explain" && (
                <div>
                  <div className="label-eyebrow text-[#3D5945] mb-2">{t(lang, "lesson_step_explain")}</div>
                  <p className="text-lg text-[#1B211E] leading-relaxed">{lesson.explain[lang]}</p>
                </div>
              )}

              {stepKey === "observe" && (
                <div>
                  <div className="label-eyebrow text-[#3D5945] mb-2">{t(lang, "lesson_step_observe")}</div>
                  <p className="text-[#47514B] leading-relaxed">{lesson.observe[lang]}</p>
                </div>
              )}

              {stepKey === "practice" && (
                <div>
                  <div className="label-eyebrow text-[#D97A62] mb-2">{t(lang, "lesson_step_practice")}</div>
                  <p className="text-[#1B211E] leading-relaxed">
                    {lesson.practice.instructions[lang]}
                  </p>

                  {lesson.practice.target_table && (
                    <div className="mt-5 rounded-xl border border-[#E5E1D8] bg-white p-4">
                      <div className="text-[11px] uppercase tracking-[0.18em] text-[#6C7A71] mb-2">
                        Target
                      </div>
                      <table className="w-full text-xs border-collapse">
                        <tbody>
                          {lesson.practice.target_table.map((row, ri) => (
                            <tr key={ri}>
                              {row.map((c, ci) => (
                                <td
                                  key={ci}
                                  className={`border border-[#ECE8DE] px-2 py-1 ${
                                    ri === 0 ? "font-semibold bg-[#FBF9F3]" : ""
                                  }`}
                                >
                                  {String(c)}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {lesson.practice.type === "format" && (
                    <button
                      onClick={() => setBoldRow0((v) => !v)}
                      data-testid="practice-bold-btn"
                      className={`mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-semibold btn-lift ${
                        boldRow0
                          ? "bg-[#1B211E] text-white border-[#1B211E]"
                          : "bg-white text-[#1B211E] border-[#E5E1D8]"
                      }`}
                    >
                      <Bold size={14} />
                      {boldRow0 ? "G ✓" : "G"}
                    </button>
                  )}

                  <div className="mt-6 flex items-center gap-3">
                    <button
                      onClick={verify}
                      data-testid="practice-verify-btn"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#4A6B53] text-white text-sm font-semibold btn-lift hover:bg-[#3D5945]"
                    >
                      <Check size={14} /> {t(lang, "apply")}
                    </button>
                    <button
                      onClick={() => {
                        setData(lesson.practice.initialData.map((r) => [...r]));
                        setBoldRow0(false);
                        setSortState(null);
                        if (lesson.practice.type === "filter") {
                          const set = new Set(
                            (lesson.practice.initialData || []).map(
                              (r) => r[lesson.practice.filterCol]
                            )
                          );
                          setFilterValues(Array.from(set));
                        }
                        setFeedback(null);
                      }}
                      data-testid="practice-reset-btn"
                      className="inline-flex items-center gap-2 px-3 py-2 rounded-full border border-[#E5E1D8] text-sm text-[#47514B] btn-lift hover:border-[#A5C2AE]"
                    >
                      <RefreshCcw size={13} /> {t(lang, "reset")}
                    </button>
                  </div>

                  <AnimatePresence>
                    {feedback === "ok" && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="mt-4 rounded-xl bg-[#E8F0EA] border border-[#A5C2AE] px-4 py-3 text-sm text-[#3D5945] font-medium flex items-center gap-2"
                        data-testid="practice-feedback-ok"
                      >
                        <Sparkles size={14} /> {t(lang, "correct")} ✓
                      </motion.div>
                    )}
                    {feedback === "ko" && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="mt-4 rounded-xl bg-[#F8EAE6] border border-[#E2B4A4] px-4 py-3 text-sm text-[#A0543F] font-medium"
                        data-testid="practice-feedback-ko"
                      >
                        {t(lang, "try_again")}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}

              {stepKey === "summary" && (
                <div>
                  <div className="label-eyebrow text-[#3D5945] mb-2">{t(lang, "lesson_step_summary")}</div>
                  <h3 className="font-display text-xl font-bold text-[#1B211E] mb-4">
                    {t(lang, "key_takeaways")}
                  </h3>
                  <ul className="space-y-3">
                    {lesson.summary[lang].map((line, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="mt-1 h-5 w-5 rounded-full bg-[#E8F0EA] text-[#3D5945] flex items-center justify-center font-semibold text-[11px]">
                          {i + 1}
                        </span>
                        <span className="text-[#1B211E] leading-relaxed">{line}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={finish}
                    data-testid="lesson-finish-btn"
                    className="mt-8 inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#4A6B53] text-white font-semibold text-sm btn-lift hover:bg-[#3D5945]"
                  >
                    <Check size={15} /> {t(lang, "finish")}
                  </button>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Bottom nav */}
          <div className="mt-12 flex items-center justify-between border-t border-[#E5E1D8] pt-6">
            <button
              onClick={goPrev}
              disabled={stepIdx === 0}
              data-testid="lesson-prev-btn"
              className="inline-flex items-center gap-1.5 text-sm text-[#47514B] disabled:opacity-30 btn-lift"
            >
              <ArrowLeft size={14} /> {t(lang, "prev")}
            </button>
            {stepIdx < STEPS.length - 1 ? (
              <button
                onClick={goNext}
                data-testid="lesson-next-btn"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#E5E1D8] text-[#1B211E] font-semibold text-sm btn-lift hover:border-[#A5C2AE]"
              >
                {t(lang, "next")} <ArrowRight size={14} />
              </button>
            ) : null}
          </div>
        </div>
      </div>

      {/* RIGHT pane */}
      <div className="col-span-7 xl:col-span-8 h-full overflow-y-auto bg-white">
        <div className="p-8">
          {stepKey === "demo" && lesson.demo.type === "before-after" ? (
            <BeforeAfter before={lesson.demo.before} after={lesson.demo.after} />
          ) : stepKey === "demo" && lesson.demo.type === "animated" ? (
            <div>
              <div className="label-eyebrow text-[#3D5945] mb-3">
                {t(lang, "lesson_step_demo")}
              </div>
              <AnimatedDemo spec={lesson.demo} />
            </div>
          ) : isPractice && lesson.practice.type === "sort" ? (
            <div>
              <div className="label-eyebrow text-[#3D5945] mb-3">
                {t(lang, "lesson_step_practice")}
              </div>
              <SortFilterTable
                mode="sort"
                headers={lesson.practice.headers}
                rows={lesson.practice.initialData}
                sortState={sortState}
                setSortState={setSortState}
                sortCol={lesson.practice.sortCol}
              />
            </div>
          ) : isPractice && lesson.practice.type === "filter" ? (
            <div>
              <div className="label-eyebrow text-[#3D5945] mb-3">
                {t(lang, "lesson_step_practice")}
              </div>
              <SortFilterTable
                mode="filter"
                headers={lesson.practice.headers}
                rows={lesson.practice.initialData}
                filterValues={filterValues}
                setFilterValues={setFilterValues}
                filterCol={lesson.practice.filterCol}
              />
            </div>
          ) : isPractice ? (
            <div>
              <div className="label-eyebrow text-[#3D5945] mb-3">
                {t(lang, "lesson_step_practice")}
              </div>
              <ExcelSim
                data={data}
                onChange={setData}
                boldRow0={boldRow0}
                highlight={lesson.practice.target}
                height={Math.max(280, (data.length + 1) * 36)}
                testId="practice-excel-sim"
              />
            </div>
          ) : (
            <div>
              <div className="label-eyebrow text-[#3D5945] mb-3">
                {t(lang, "lesson_step_observe")}
              </div>
              <ExcelSim
                data={
                  lesson.practice.target_table || lesson.practice.initialData
                }
                onChange={() => {}}
                readOnly
                boldRow0={false}
                height={Math.max(260, (lesson.practice.initialData.length + 1) * 36)}
                testId="observe-excel-sim"
              />
              <p className="text-xs text-[#6C7A71] mt-3 font-mono">
                {t(lang, "app_name")} • {lesson.title[lang]}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
