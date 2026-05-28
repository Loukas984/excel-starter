import React, { useState, useRef, useEffect } from "react";
import { useApp } from "../context/AppContext";
import { t } from "../i18n";

// Two static tables side by side, draggable comparator slider.
export default function BeforeAfter({ before, after }) {
  const { lang } = useApp();
  const [pos, setPos] = useState(50); // 0..100
  const wrapRef = useRef(null);
  const dragging = useRef(false);

  useEffect(() => {
    const onMove = (e) => {
      if (!dragging.current || !wrapRef.current) return;
      const r = wrapRef.current.getBoundingClientRect();
      const x = Math.min(Math.max(e.clientX - r.left, 0), r.width);
      setPos((x / r.width) * 100);
    };
    const onUp = () => (dragging.current = false);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className="relative w-full rounded-xl overflow-hidden border border-[#E5E1D8] bg-white select-none"
      style={{ minHeight: 220 }}
      data-testid="before-after-slider"
    >
      {/* AFTER full */}
      <div className="absolute inset-0 p-4">
        <div className="label-eyebrow text-[#3D5945] mb-2">{t(lang, "after")}</div>
        <TableView data={after} pretty />
      </div>
      {/* BEFORE clipped */}
      <div
        className="absolute inset-0 p-4 bg-[#FDFBF7]"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        <div className="label-eyebrow text-[#6C7A71] mb-2">{t(lang, "before")}</div>
        <TableView data={before} />
      </div>
      {/* Drag handle */}
      <div
        className="absolute top-0 bottom-0 cursor-ew-resize"
        style={{ left: `calc(${pos}% - 1px)` }}
        onMouseDown={() => (dragging.current = true)}
        data-testid="before-after-handle"
      >
        <div className="w-[2px] h-full bg-[#4A6B53]/40" />
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 left-1/2 h-9 w-9 rounded-full bg-white border border-[#4A6B53] shadow-soft flex items-center justify-center text-[#4A6B53] font-bold text-xs">
          ⇆
        </div>
      </div>
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[11px] text-[#6C7A71] bg-white/80 backdrop-blur px-2 py-1 rounded-full border border-[#E5E1D8]">
        {t(lang, "drag_to_compare")}
      </div>
    </div>
  );
}

function TableView({ data, pretty = false }) {
  return (
    <div className="overflow-hidden rounded-lg border border-[#ECE8DE]">
      <table className="w-full text-sm border-collapse">
        <tbody>
          {data.map((row, ri) => (
            <tr key={ri}>
              {row.map((cell, ci) => (
                <td
                  key={ci}
                  className={[
                    "border border-[#ECE8DE] px-2 py-1.5",
                    pretty && ri === 0
                      ? "bg-[#E8F0EA] font-semibold text-[#1B211E]"
                      : "bg-white text-[#47514B]",
                    pretty && ri > 0 && ri % 2 === 0 ? "bg-[#FBF9F3]" : "",
                  ].join(" ")}
                >
                  {String(cell ?? "")}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
