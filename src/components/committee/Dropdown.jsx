export default function Dropdown({
  label,
  icon,
  value,
  onChange,
  options = [],
}) {
  return (
    <div className="relative group">
      {/* Label */}
      <label
        className="
          flex items-center gap-2 mb-2
          text-sm font-semibold tracking-wide
          text-slate-300
        "
      >
        <span className="text-slate-400">{icon}</span>
        <span>{label}</span>
      </label>

      {/* Select Wrapper */}
      <div className="relative">
        {/* Glow on focus */}
        <div
          className="
            pointer-events-none
            absolute inset-0 rounded-xl
            bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-blue-500/20
            opacity-0 group-focus-within:opacity-100
            blur-lg transition-opacity duration-300
          "
        />

        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="
            relative z-10
            w-full px-4 py-3 pr-10
            rounded-xl

            bg-slate-900/80 backdrop-blur-md
            border border-slate-700/60
            text-slate-100 text-sm font-medium

            shadow-lg shadow-black/40
            transition-all duration-200

            focus:outline-none
            focus:border-blue-500/70
            focus:ring-2 focus:ring-blue-500/30

            hover:border-slate-500
            cursor-pointer
          "
        >
          {options.map((o, i) => (
            <option
              key={i}
              value={o}
              className="bg-slate-900 text-slate-100"
            >
              {o}
            </option>
          ))}
        </select>

        {/* Custom arrow */}
        <div
          className="
            pointer-events-none
            absolute inset-y-0 right-3
            flex items-center
            text-slate-400
            group-focus-within:text-blue-400
            transition-colors
          "
        >
          ▼
        </div>
      </div>
    </div>
  );
}
