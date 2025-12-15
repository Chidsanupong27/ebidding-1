import { Trophy } from "lucide-react";

function formatPrice(value) {
  if (value === null || value === undefined) return "-";
  if (typeof value === "number") return value.toLocaleString();
  const n = Number(String(value).replace(/,/g, ""));
  return isNaN(n) ? "-" : n.toLocaleString();
}

export default function WinnerInfoCard({
  winner,
  label = "ผู้ชนะการเสนอราคา",
  unit = "บาท",
}) {
  if (!winner) return null;

  return (
    <div
      className="
        relative overflow-hidden
        bg-slate-900/80 backdrop-blur-xl
        border border-slate-700/50
        rounded-3xl
        shadow-2xl shadow-black/60
        p-6
        flex items-center gap-5
      "
    >
      {/* ===== Glow Accent ===== */}
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-emerald-500/10 rounded-full blur-3xl" />

      {/* ===== Icon ===== */}
      <div
        className="
          relative z-10
          p-4
          rounded-2xl
          bg-gradient-to-br from-yellow-400/20 to-amber-500/20
          border border-yellow-400/30
          shadow-lg shadow-yellow-900/40
          shrink-0
        "
      >
        <Trophy className="w-8 h-8 text-yellow-400" />
      </div>

      {/* ===== Content ===== */}
      <div className="relative z-10 min-w-0">
        <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
          {label}
        </p>

        <h2 className="text-2xl font-extrabold text-white truncate mt-1">
          {winner.name || "-"}
        </h2>

        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-sm text-slate-400">ราคาที่ชนะ</span>
          <span className="text-xl font-bold text-emerald-400">
            {formatPrice(winner.price)} {unit}
          </span>
        </div>
      </div>

      {/* ===== Status Badge ===== */}
      <div
        className="
          absolute top-4 right-4
          px-3 py-1.5
          rounded-full
          text-xs font-bold
          bg-emerald-500/15
          text-emerald-400
          border border-emerald-400/30
          shadow-sm
        "
      >
        ✔ WINNER
      </div>
    </div>
  );
}
