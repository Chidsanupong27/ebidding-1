import { Info } from "lucide-react";

function formatValue(value) {
  if (value === null || value === undefined) return "-";
  if (typeof value === "number") {
    return value.toLocaleString();
  }
  return value;
}

// Premium Info Box (Black Theme)
export default function InfoBox({
  label = "ราคากลาง",
  value,
  unit = "บาท",
  description = "* ข้อมูลนี้สำหรับใช้ประกอบการพิจารณาเปิดซอง",
}) {
  return (
    <div
      className="
        group
        bg-slate-900/70 backdrop-blur-xl
        border border-slate-700/50
        rounded-3xl p-5
        flex items-center gap-4
        shadow-xl shadow-black/40
        transition-all duration-300
        hover:border-blue-400/40
        hover:shadow-2xl hover:shadow-blue-500/10
      "
    >
      {/* Icon */}
      <div
        className="
          w-11 h-11 shrink-0
          flex items-center justify-center
          rounded-full
          bg-blue-500/15 text-blue-400
          border border-blue-400/30
          shadow-md
          transition-all duration-300
          group-hover:scale-110
          group-hover:shadow-blue-500/30
        "
      >
        <Info size={20} />
      </div>

      {/* Content */}
      <div className="min-w-0">
        <p className="text-slate-100 font-semibold text-lg tracking-wide">
          {label} :
          <span className="ml-2 text-blue-400">
            {formatValue(value)} {unit}
          </span>
        </p>

        {description && (
          <p className="text-xs text-slate-400 mt-1 leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
