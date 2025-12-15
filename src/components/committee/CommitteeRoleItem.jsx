import Dropdown from "./Dropdown";
import { Lock } from "lucide-react";

export default function CommitteeRoleItem({
  role,
  icon,
  value,
  onChange,
}) {
  const { label, locked, options, required } = role;

  return (
    <div
      className={`
        relative p-5 rounded-2xl border
        backdrop-blur-md transition-all duration-300
        ${
          locked
            ? "bg-slate-800/60 border-slate-700/50"
            : "bg-slate-800/80 border-slate-600/60 hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-500/10"
        }
      `}
    >
      {/* Glow (เฉพาะ role ที่ต้องเลือก) */}
      {!locked && (
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 opacity-0 hover:opacity-100 transition-opacity blur-xl" />
      )}

      <div className="relative z-10 space-y-2">
        {/* Label */}
        <label className="flex items-center gap-3 text-sm font-semibold text-slate-200">
          <div
            className={`
              p-2 rounded-xl
              ${
                locked
                  ? "bg-slate-700/50 text-slate-400"
                  : "bg-blue-500/20 text-blue-400"
              }
              shadow-lg
            `}
          >
            {icon}
          </div>

          <span className="flex items-center gap-2">
            {label}

            {required && (
              <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-red-500/20 text-red-300 border border-red-400/30">
                REQUIRED
              </span>
            )}
          </span>

          {locked && (
            <span className="ml-auto flex items-center gap-1 text-xs text-slate-400">
              <Lock size={14} />
              Locked
            </span>
          )}
        </label>

        {/* Content */}
        {locked ? (
          <input
            type="text"
            className="
              w-full px-4 py-3 rounded-xl
              bg-slate-900/60 text-slate-300 text-sm
              border border-slate-700/50
              cursor-not-allowed
              shadow-inner
            "
            value={value || options[0] || ""}
            disabled
          />
        ) : (
          <Dropdown
            icon={null}
            label={null}
            value={value || ""}
            onChange={onChange}
            options={options}
          />
        )}
      </div>

      {/* Required Glow Dot */}
      {required && !value && !locked && (
        <div className="absolute top-3 right-3">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
          </span>
        </div>
      )}
    </div>
  );
}
