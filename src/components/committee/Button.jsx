import { ArrowLeft, ArrowRight } from "lucide-react";

export default function Button({ type }) {
  const isNext = type === "next";

  return (
    <button
      className={`
        relative overflow-hidden
        flex items-center gap-3
        px-7 py-3 rounded-2xl font-bold text-sm
        tracking-wide

        transition-all duration-300 ease-out
        active:scale-[0.97]

        backdrop-blur-md
        border border-white/10

        shadow-xl shadow-black/40
        hover:shadow-2xl hover:shadow-black/60

        ${isNext
          ? `
            /* NEXT – Emerald Premium */
            bg-gradient-to-br from-emerald-600 via-emerald-500 to-emerald-700
            text-white
            hover:from-emerald-500 hover:via-emerald-600 hover:to-emerald-700
            ring-1 ring-emerald-400/40
          `
          : `
            /* BACK – Dark Soft */
            bg-gradient-to-br from-slate-700 via-slate-600 to-slate-700
            text-slate-100
            hover:from-slate-600 hover:via-slate-700 hover:to-slate-800
            ring-1 ring-slate-400/30
          `
        }
      `}
    >
      {/* Shine effect */}
      <span
        className="
          pointer-events-none
          absolute inset-0
          bg-gradient-to-r from-transparent via-white/20 to-transparent
          translate-x-[-200%]
          hover:translate-x-[200%]
          transition-transform duration-700
        "
      />

      {/* ICON LEFT */}
      {!isNext && (
        <ArrowLeft
          size={18}
          className="relative z-10 opacity-80"
          strokeWidth={2.5}
        />
      )}

      {/* TEXT */}
      <span className="relative z-10">
        {isNext ? "ยืนยัน" : "ย้อนกลับ"}
      </span>

      {/* ICON RIGHT */}
      {isNext && (
        <ArrowRight
          size={18}
          className="relative z-10 opacity-80"
          strokeWidth={2.5}
        />
      )}
    </button>
  );
}
