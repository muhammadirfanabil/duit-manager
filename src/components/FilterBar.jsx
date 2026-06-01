import { useState } from "react";
import { useApp } from "../contexts/AppContext";
import { SlidersHorizontal, X } from "lucide-react";
import { ChevronDown, ChevronUp } from "lucide-react";

export default function FilterBar({ onFilter }) {
  const { categories, sources } = useApp();
  const [open, setOpen] = useState(false);
  const [filters, setFilters] = useState({
    search: "",
    source: "Semua",
    tglFrom: "",
    tglTo: "",
    jumlahMin: "",
    jumlahMax: "",
    kategori: "",
  });

  const handleChange = (key, val) => {
    const updated = { ...filters, [key]: val };
    setFilters(updated);
    onFilter(updated);
  };

  const handleReset = () => {
    const reset = {
      search: "",
      source: "Semua",
      tglFrom: "",
      tglTo: "",
      jumlahMin: "",
      jumlahMax: "",
      kategori: "",
    };
    setFilters(reset);
    onFilter(reset);
  };

  const activeCount = [
    filters.search,
    filters.tglFrom,
    filters.tglTo,
    filters.jumlahMin,
    filters.jumlahMax,
    filters.kategori,
    filters.source !== "Semua" ? filters.source : "",
  ].filter(Boolean).length;

  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
      {/* Toggle */}
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between items-center px-4 py-3"
      >
        <div className="flex items-center gap-2 text-[#0F5845] font-semibold text-sm">
          <SlidersHorizontal size={16} />
          Filter & Cari
          {activeCount > 0 && (
            <span className="bg-[#0F5845] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {activeCount}
            </span>
          )}
        </div>
        <span className="text-gray-400 text-xs">
          {open ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </span>
      </button>

      {/* Content */}
      {open && (
        <div className="px-4 pb-4 flex flex-col gap-3 border-t border-gray-50">
          <input
            type="text"
            placeholder="Cari keterangan..."
            value={filters.search}
            onChange={(e) => handleChange("search", e.target.value)}
            className="border border-gray-400 rounded-xl px-3 py-2 text-sm mt-3"
          />

          <select
            value={filters.source}
            onChange={(e) => handleChange("source", e.target.value)}
            className="border border-gray-400 rounded-xl px-3 py-2 text-sm"
          >
            {["Semua", ...sources.map((s) => s[1])].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>

          <select
            value={filters.kategori}
            onChange={(e) => handleChange("kategori", e.target.value)}
            className="border border-gray-400 rounded-xl px-3 py-2 text-sm"
          >
            <option value="">Semua Kategori</option>
            {categories.map((c, i) => (
              <option key={i} value={c[1]}>
                {c[1]}
              </option>
            ))}
          </select>

          <div className="flex gap-2">
            <input
              type="date"
              value={filters.tglFrom}
              onChange={(e) => handleChange("tglFrom", e.target.value)}
              className="border border-gray-400 rounded-xl px-3 py-2 text-sm flex-1"
            />
            <input
              type="date"
              value={filters.tglTo}
              onChange={(e) => handleChange("tglTo", e.target.value)}
              className="border border-gray-400 rounded-xl px-3 py-2 text-sm flex-1"
            />
          </div>

          <div className="flex gap-2">
            <input
              type="number"
              placeholder="Min (Rp)"
              value={filters.jumlahMin}
              onChange={(e) => handleChange("jumlahMin", e.target.value)}
              className="border border-gray-400 rounded-xl px-3 py-2 text-sm flex-1"
            />
            <input
              type="number"
              placeholder="Max (Rp)"
              value={filters.jumlahMax}
              onChange={(e) => handleChange("jumlahMax", e.target.value)}
              className="border border-gray-400 rounded-xl px-3 py-2 text-sm flex-1"
            />
          </div>

          {activeCount > 0 && (
            <button
              onClick={handleReset}
              className="flex items-center justify-center gap-1 text-[#D14E59] text-sm font-semibold"
            >
              <X size={14} /> Reset Filter
            </button>
          )}
        </div>
      )}
    </div>
  );
}
