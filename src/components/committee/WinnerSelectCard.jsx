import { Building2, Check, Lock } from "lucide-react";

function formatPrice(value) {
  if (value === null || value === undefined) return "-";
  if (typeof value === "number") return value.toLocaleString();
  const n = Number(String(value).replace(/,/g, ""));
  return isNaN(n) ? "-" : n.toLocaleString();
}

// ⭐ การ์ดสำหรับเลือก "ผู้ชนะ"
export default function WinnerSelectCard({
  company,
  selected,
  onSelect,
}) {
  if (!company) return null;

  // ❌ ถ้าสถานะไม่ใช่ "ส่งสำเร็จ" → disable
  const isDisabled = company.status !== "ส่งสำเร็จ";

  // ✔ ตรวจว่าบริษัทนี้ถูกเลือกหรือไม่
  const isSelected = selected === company.id;

  return (
    <div
      role="button"
      tabIndex={isDisabled ? -1 : 0}
      aria-disabled={isDisabled}
      onClick={() => !isDisabled && onSelect?.()}
      onKeyDown={(e) => {
        if (!isDisabled && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          onSelect?.();
        }
      }}
      className={`
        relative overflow-hidden
        rounded-3xl border backdrop-blur-xl
        p-6 transition-all duration-300
        focus:outline-none

        ${
          isSelected
            ? `
              bg-gradient-to-br from-slate-800 to-slate-900
              border-emerald-400/50
              ring-2 ring-emerald-400/40
              shadow-2xl shadow-emerald-500/20
              scale-[1.01]
            `
            : `
              bg-slate-800/60
              border-slate-700/50
              hover:border-slate-600
              hover:shadow-xl hover:shadow-black/40
              hover:-translate-y-0.5
            `
        }

        ${
          isDisabled
            ? "opacity-50 cursor-not-allowed"
            : "cursor-pointer"
        }
      `}
    >
      {/* ===== Glow Accent (selected) ===== */}
      {isSelected && (
        <div className="absolute -top-20 -right-20 w-56 h-56 bg-emerald-500/20 rounded-full blur-3xl" />
      )}

      {/* ===== Header ===== */}
      <div className="relative z-10 flex items-center gap-4">
        {/* Icon */}
        <div
          className={`
            p-3 rounded-2xl shrink-0
            ${
              isSelected
                ? "bg-emerald-500/20 text-emerald-400"
                : "bg-slate-700/50 text-slate-300"
            }
          `}
        >
          {isDisabled ? (
            <Lock className="w-6 h-6" />
          ) : (
            <Building2 className="w-6 h-6" />
          )}
        </div>

        {/* Info */}
        <div className="min-w-0 flex-1">
          <h2 className="text-xl font-bold text-white truncate">
            {company.name || "-"}
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            ราคาเสนอ
            <span className="ml-2 text-lg font-semibold text-emerald-400">
              {formatPrice(company.price)} บาท
            </span>
          </p>

          {isDisabled && (
            <p className="mt-1 text-xs text-slate-500">
              * ยังไม่สามารถเลือกได้ (สถานะยังไม่สมบูรณ์)
            </p>
          )}
        </div>
      </div>

      {/* ===== Selected Badge ===== */}
      {isSelected && (
        <div
          className="
            absolute top-4 right-4
            flex items-center gap-1
            bg-emerald-500 text-white
            px-3 py-1.5 rounded-full
            text-xs font-bold
            shadow-lg shadow-emerald-500/40
            animate-fadeIn
          "
        >
          <Check className="w-4 h-4" />
          ผู้ชนะ
        </div>
      )}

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
