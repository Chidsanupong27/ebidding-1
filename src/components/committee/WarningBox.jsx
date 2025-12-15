import { AlertTriangle, Info, CheckCircle, XCircle } from "lucide-react";

const VARIANT_UI = {
  warning: {
    icon: AlertTriangle,
    accent: "text-amber-400",
    ring: "ring-amber-400/30",
    glow: "shadow-amber-500/20",
    label: "คำเตือน",
  },
  error: {
    icon: XCircle,
    accent: "text-red-400",
    ring: "ring-red-400/30",
    glow: "shadow-red-500/20",
    label: "ข้อผิดพลาด",
  },
  info: {
    icon: Info,
    accent: "text-blue-400",
    ring: "ring-blue-400/30",
    glow: "shadow-blue-500/20",
    label: "ข้อมูล",
  },
  success: {
    icon: CheckCircle,
    accent: "text-emerald-400",
    ring: "ring-emerald-400/30",
    glow: "shadow-emerald-500/20",
    label: "สำเร็จ",
  },
};

export default function WarningBox({
  title = "แจ้งเตือน",
  message = "",
  variant = "warning", // warning | error | info | success
}) {
  const ui = VARIANT_UI[variant] || VARIANT_UI.warning;
  const Icon = ui.icon;

  return (
    <div
      className={`
        max-w-5xl mx-auto mt-8
        relative overflow-hidden
        rounded-3xl
        border border-slate-700/50
        bg-slate-900/70 backdrop-blur-xl
        p-6
        flex gap-4
        shadow-2xl shadow-black/50
        ring-1 ${ui.ring}
        ${ui.glow}
        animate-fadeIn
      `}
    >
      {/* ===== Glow Accent ===== */}
      <div
        className={`
          absolute -top-16 -right-16
          w-40 h-40 rounded-full blur-3xl
          ${ui.accent.replace("text-", "bg-")}/20
        `}
      />

      {/* ===== Icon ===== */}
      <div
        className={`
          relative z-10
          w-12 h-12
          flex items-center justify-center
          rounded-2xl
          bg-slate-800
          ${ui.accent}
        `}
      >
        <Icon className="w-6 h-6" />
      </div>

      {/* ===== Content ===== */}
      <div className="relative z-10 min-w-0">
        <div className="flex items-center gap-2">
          <h3 className="text-lg font-bold text-white tracking-wide">
            {title}
          </h3>
          <span
            className={`
              text-[10px] px-2 py-0.5 rounded-full
              bg-slate-800
              ${ui.accent}
              font-semibold tracking-wider
            `}
          >
            {ui.label}
          </span>
        </div>

        {message && (
          <p className="mt-1 text-sm text-slate-300 leading-relaxed">
            {message}
          </p>
        )}
      </div>

      {/* ===== Bottom Shine ===== */}
      <div
        className="
          absolute inset-x-0 bottom-0 h-px
          bg-gradient-to-r from-transparent via-white/10 to-transparent
        "
      />
    </div>
  );
}
