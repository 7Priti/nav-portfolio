import React, { useEffect, useMemo, useState } from "react";
import * as XLSX from "xlsx";
import { BarChart, XAxis, YAxis, Tooltip, Bar } from "recharts";

const Portfolio = () => {
  const [rawRows, setRawRows] = useState([]);

  async function parseExcelArrayBuffer(ab) {
    const workbook = XLSX.read(ab, { type: "array" });
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const json = XLSX.utils.sheet_to_json(worksheet);
    return { json, sheetName };
  }

//   useEffect(() => {
//     let canceled = false;
//     async function loadExcel() {
//       try {
//         const res = await fetch("/data.xlsx");
//         if (!res.ok) return;
//         const ab = await res.arrayBuffer();
//         const { json } = await parseExcelArrayBuffer(ab);
//         if (!canceled) setRawRows(json);
//       } catch (err) {
//         console.error(err);
//       }
//     }
//     loadExcel();
//     return () => (canceled = true);
//   }, []);
  useEffect(() => {
  let canceled = false;

  async function loadExcel() {
    try {
      const res = await fetch("/data.xlsx");
      if (!res.ok) {
        console.error("Excel file not found!");
        return;
      }
      const ab = await res.arrayBuffer();
      const workbook = XLSX.read(ab, { type: "array" });
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      const json = XLSX.utils.sheet_to_json(worksheet);
      console.log("Excel JSON:", json); // Debug: check data
      if (!canceled) setRawRows(json);
    } catch (err) {
      console.error("Error loading Excel:", err);
    }
  }

  loadExcel();
  return () => (canceled = true);
}, []);

  const monthlyReturns = useMemo(() => {
    if (rawRows.length < 2) return [];
    return rawRows.slice(1).map((row, i) => {
      const prev = rawRows[i];
      const ret = (row["NAV (Rs)"] - prev["NAV (Rs)"]) / prev["NAV (Rs)"];
      return { month: row["NAV Date"], return: ret };
    });
  }, [rawRows]);

  return (
    <div>
      <h3 className="font-semibold mb-3">Month-on-Month Returns</h3>
      <div>
       <div className="overflow-x-auto overflow-y-auto max-h-64 border table-container">
  <table className="w-full text-sm border-collapse">
    <thead className="sticky top-0 bg-gray-50 z-10">
      <tr className="text-left text-xs text-gray-500">
        <th className="py-2">NAV Date</th>
        <th className="py-2">NAV (Rs)</th>
      </tr>
    </thead>
    <tbody>
      {rawRows.length === 0 ? (
        <tr>
          <td colSpan={2} className="py-2 text-center">Loading...</td>
        </tr>
      ) : (
        rawRows.map((row, i) => (
          <tr key={i} className="border-t">
            <td className="py-2">{row["NAV Date"]}</td>
            <td className="py-2">{row["NAV (Rs)"]}</td>
          </tr>
        ))
      )}
    </tbody>
  </table>
</div>
 <h3 className="font-semibold my-4">Equity curve</h3>
        {monthlyReturns.length > 0 && (
          <BarChart width={1100} height={240} data={monthlyReturns}>
            <XAxis dataKey="month" />
            <YAxis tickFormatter={(v) => `${(v * 100).toFixed(1)}%`} />
            <Tooltip formatter={(value) => `${(value * 100).toFixed(2)}%`} />
            <Bar dataKey="return" fill="#4F46E5" />
          </BarChart>
        )}
      </div>
    </div>
  );
};

export default Portfolio;