import { AlertTriangle } from "lucide-react";

export default function ValidationAlert({ show }) {
  if (!show) return null;

  return (
    <div className="max-w-6xl mx-auto mt-4 px-4 relative">
      {/* Glow background */}
      <div className="absolute inset-0 bg-red-500/20 blur-2xl rounded-2xl" />

      {/* Alert box */}
      <div
        className="
          relative
          flex items-center gap-3
          bg-slate-900/80 backdrop-blur-xl
          border border-red-500/40
          text-red-300
          px-5 py-3
          rounded-2xl
          shadow-2xl shadow-black/60
          animate-[fadeDown_0.35s_ease-out]
        "
      >
        {/* Icon */}
        <div className="relative">
          <AlertTriangle className="w-6 h-6 text-red-400" />
          <div className="absolute inset-0 bg-red-500/40 blur-lg animate-pulse rounded-full" />
        </div>

        {/* Text */}
        <div className="flex flex-col">
          <span className="text-sm font-semibold tracking-wide">
            ข้อมูลไม่ครบถ้วน
          </span>
          <span className="text-xs text-red-400/80">
            กรุณากรอกข้อมูลคณะกรรมการให้ครบก่อนดำเนินการต่อ
          </span>
        </div>
      </div>

      {/* Custom animation (Tailwind inline) */}
      <style>
        {`
          @keyframes fadeDown {
            from {
              opacity: 0;
              transform: translateY(-8px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>
    </div>
  );
}
