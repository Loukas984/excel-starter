import React, { useEffect, useRef } from "react";
import { HotTable } from "@handsontable/react-wrapper";
import { registerAllModules } from "handsontable/registry";

registerAllModules();

// Wrapper around Handsontable with a controlled interface and "bold row 0" support.
// Props:
//   data: 2D array
//   onChange: (newData) => void
//   boldRow0: boolean
//   readOnly: boolean
//   highlight: { row, col } | null  -> just visually selected
//   height: number
//   showRowHeaders, showColHeaders
export default function ExcelSim({
  data,
  onChange,
  boldRow0 = false,
  readOnly = false,
  highlight = null,
  height = 320,
  rowHeaders = true,
  colHeaders = true,
  testId = "excel-sim",
}) {
  const hotRef = useRef(null);

  useEffect(() => {
    if (!hotRef.current?.hotInstance) return;
    if (highlight && highlight.row != null && highlight.col != null) {
      try {
        hotRef.current.hotInstance.selectCell(highlight.row, highlight.col);
      } catch (e) {
        // ignore
      }
    }
  }, [highlight]);

  const cells = (row, col) => {
    const meta = {};
    if (boldRow0 && row === 0) {
      meta.className = "ht-row0-bold";
    }
    return meta;
  };

  return (
    <div
      className="excel-sim-wrap rounded-xl overflow-hidden border border-[#E5E1D8] bg-white shadow-soft"
      data-testid={testId}
    >
      <HotTable
        ref={hotRef}
        data={data}
        rowHeaders={rowHeaders}
        colHeaders={colHeaders ? (c) => String.fromCharCode(65 + c) : false}
        height={height}
        width="100%"
        stretchH="all"
        autoWrapRow={true}
        autoWrapCol={true}
        readOnly={readOnly}
        licenseKey="non-commercial-and-evaluation"
        cells={cells}
        afterChange={(changes, source) => {
          if (!changes || source === "loadData") return;
          if (!onChange) return;
          // Build full data from instance
          const full = hotRef.current.hotInstance.getData();
          onChange(full);
        }}
      />
      <style>{`
        .ht-row0-bold { font-weight: 700 !important; background: #FAF7EE !important; }
      `}</style>
    </div>
  );
}
