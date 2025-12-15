export default function SubmitSummaryBar({
  onBack,
  onSubmit,
  submitting = false,
}) {
  return (
    <div
      className="
        fixed bottom-0 left-0 w-full z-50
        bg-slate-900/80 backdrop-blur-xl
        border-t border-slate-700/50
        shadow-[0_-10px_40px_rgba(0,0,0,0.6)]
      "
    >
      {/* Glow line */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent" />

      <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* ⬅ Back */}
        <button
          type="button"
          onClick={onBack}
          disabled={submitting}
          className="
            px-6 py-3 rounded-xl
            font-semibold text-slate-200
            bg-slate-800/80
            border border-slate-700/50
            hover:bg-slate-700/80
            hover:border-slate-500
            transition-all duration-200
            disabled:opacity-50
            disabled:cursor-not-allowed
          "
        >
          ← ย้อนกลับ
        </button>

        {/* ✅ Confirm */}
        <div className="relative group">
          {/* Glow */}
          <div
            className="
              absolute -inset-1
              bg-gradient-to-r from-emerald-500/50 to-green-600/50
              blur-lg opacity-0
              group-hover:opacity-100
              transition
              rounded-xl
            "
          />

          <button
            type="button"
            onClick={onSubmit}
            disabled={submitting}
            className={
              submitting
                ? `
                  relative px-8 py-3 rounded-xl
                  font-bold text-white
                  bg-slate-700 cursor-not-allowed
                `
                : `
                  relative px-8 py-3 rounded-xl
                  font-bold text-white
                  bg-gradient-to-r from-emerald-500 to-green-600
                  hover:from-emerald-400 hover:to-green-500
                  shadow-lg shadow-emerald-900/40
                  transition-all duration-200
                  hover:scale-[1.04]
                `
            }
          >
            {submitting ? "กำลังบันทึก..." : "ยืนยัน"}
          </button>
        </div>
      </div>
    </div>
  );
}
