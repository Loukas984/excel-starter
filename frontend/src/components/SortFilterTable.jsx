import React, { useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDownAZ, ArrowUpAZ } from "lucide-react";
import { useApp } from "../context/AppContext";
import { t } from "../i18n";

/*
  SortFilterTable
  Used inside lesson practice steps for `sort` and `filter` practice types.
  Props:
    mode: "sort" | "filter"
    headers: string[]
    rows: 2D array
    sortState / setSortState  (for sort mode)
    filterValues / setFilterValues  (for filter mode; array of kept values)
    sortCol / filterCol (the target col index used by validation)
*/
export default function SortFilterTable({
  mode,
  headers,
  rows,
  sortState,
  setSortState,
  filterValues,
  setFilterValues,
  sortCol,
  filterCol,
}) {
  const { lang } = useApp();

  const displayedRows = useMemo(() => {
    let r = rows.map((row, i) => ({ id: i, cells: row, hidden: false }));
    if (mode === "sort" && sortState) {
      const { col, dir } = sortState;
      r = [...r].sort((a, b) => {
        const va = a.cells[col];
        const vb = b.cells[col];
        const na = Number(va);
        const nb = Number(vb);
        const useNum = !Number.isNaN(na) && !Number.isNaN(nb);
        const cmp = useNum ? na - nb : String(va).localeCompare(String(vb));
        return dir === "desc" ? -cmp : cmp;
      });
    }
    if (mode === "filter") {
      r = r.map((row) => ({
        ...row,
        hidden: !filterValues.includes(row.cells[filterCol]),
      }));
    }
    return r;
  }, [rows, sortState, mode, filterValues, filterCol]);

  const uniqueFilterValues = useMemo(() => {
    if (mode !== "filter") return [];
    const set = new Set(rows.map((r) => r.cells ? r.cells[filterCol] : r[filterCol]));
    return Array.from(set);
  }, [rows, filterCol, mode]);

  return (
    <div data-testid="sort-filter-table" className="space-y-4">
      {mode === "filter" && (
        <div className="flex flex-wrap items-center gap-2" data-testid="filter-chips">
          <span className="label-eyebrow text-[#6C7A71] mr-2">
            {headers[filterCol]}
          </span>
          {uniqueFilterValues.map((v) => {
            const active = filterValues.includes(v);
            return (
              <button
                key={String(v)}
                data-testid={`filter-chip-${String(v)}`}
                onClick={() =>
                  setFilterValues(
                    active
                      ? filterValues.filter((x) => x !== v)
                      : [...filterValues, v]
                  )
                }
                className={[
                  "px-3 py-1.5 rounded-full text-xs font-semibold border btn-lift",
                  active
                    ? "bg-[#4A6B53] border-[#4A6B53] text-white"
                    : "bg-white border-[#E5E1D8] text-[#6C7A71] hover:border-[#A5C2AE]",
                ].join(" ")}
              >
                {String(v)}
              </button>
            );
          })}
        </div>
      )}

      <div className="rounded-xl border border-[#E5E1D8] bg-white overflow-hidden">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr>
              {headers.map((h, i) => {
                const isSortable = mode === "sort";
                const isActive = sortState && sortState.col === i;
                return (
                  <th
                    key={i}
                    className={[
                      "border border-[#ECE8DE] bg-[#FBF9F3] px-3 py-2 text-left font-semibold text-[#1B211E]",
                      isActive ? "bg-[#E8F0EA]" : "",
                    ].join(" ")}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span>{h}</span>
                      {isSortable && (
                        <div className="flex items-center gap-1">
                          <button
                            data-testid={`sort-asc-${i}`}
                            onClick={() =>
                              setSortState({ col: i, dir: "asc" })
                            }
                            title="A → Z"
                            className={[
                              "h-6 w-6 rounded-md flex items-center justify-center btn-lift",
                              isActive && sortState.dir === "asc"
                                ? "bg-[#4A6B53] text-white"
                                : "text-[#6C7A71] hover:bg-[#F3F0E9]",
                            ].join(" ")}
                          >
                            <ArrowDownAZ size={13} />
                          </button>
                          <button
                            data-testid={`sort-desc-${i}`}
                            onClick={() =>
                              setSortState({ col: i, dir: "desc" })
                            }
                            title="Z → A"
                            className={[
                              "h-6 w-6 rounded-md flex items-center justify-center btn-lift",
                              isActive && sortState.dir === "desc"
                                ? "bg-[#4A6B53] text-white"
                                : "text-[#6C7A71] hover:bg-[#F3F0E9]",
                            ].join(" ")}
                          >
                            <ArrowUpAZ size={13} />
                          </button>
                        </div>
                      )}
                    </div>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            <AnimatePresence initial={false}>
              {displayedRows.map((row) => (
                <motion.tr
                  key={row.id}
                  layout
                  transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
                  animate={{
                    opacity: row.hidden ? 0.18 : 1,
                    filter: row.hidden ? "grayscale(60%)" : "none",
                  }}
                  data-testid={`sf-row-${row.id}`}
                >
                  {row.cells.map((c, ci) => (
                    <td
                      key={ci}
                      className={[
                        "border border-[#ECE8DE] px-3 py-1.5 text-[#47514B]",
                        mode === "sort" &&
                        sortState &&
                        sortState.col === ci
                          ? "bg-[#F4F9F5]"
                          : "",
                      ].join(" ")}
                    >
                      {String(c ?? "")}
                    </td>
                  ))}
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>
    </div>
  );
}
