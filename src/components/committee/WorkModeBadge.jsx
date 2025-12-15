import { Zap, ShieldAlert } from "lucide-react";

export default function WorkModeBadge({ mode, amount }) {
  const isHighValue = amount >= 200000;

  const isUrgent = mode === "urgent";

  return (
    <div className="max-w-6xl mx-auto mt-4 mb-3 px-4 flex items-center gap-3 relative">
      {/* Glow background */}
      <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 via-red-500/10 to-purple-500/10 blur-3xl rounded-3xl" />

      {/* Urgent / Normal Badge */}
      <div
        className={`
          relative
          flex items-center gap-2
          px-4 py-1.5
          rounded-full
          text-xs font-semibold tracking-wide
          backdrop-blur-xl
          border
          shadow-lg
          transition-all duration-300
          ${
            isUrgent
              ? "bg-orange-500/10 text-orange-300 border-orange-400/40 shadow-orange-500/30 hover:shadow-orange-500/50"
              : "bg-blue-500/10 text-blue-300 border-blue-400/40 shadow-blue-500/30 hover:shadow-blue-500/50"
          }
        `}
      >
        {isUrgent ? (
          <Zap className="w-4 h-4 text-orange-400 animate-pulse" />
        ) : (
          <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
        )}
        {isUrgent ? "งานเร่งด่วน" : "งานปกติ"}
      </div>

      {/* High Value Badge */}
      {isHighValue && (
        <div
          className="
            relative
            flex items-center gap-2
            px-4 py-1.5
            rounded-full
            text-xs font-semibold tracking-wide
            backdrop-blur-xl
            border border-red-400/40
            bg-red-500/10
            text-red-300
            shadow-lg shadow-red-500/30
            hover:shadow-red-500/50
            transition-all duration-300
          "
        >
          <ShieldAlert className="w-4 h-4 text-red-400 animate-pulse" />
          มูลค่าสูง
        </div>
      )}
    </div>
  );
}
