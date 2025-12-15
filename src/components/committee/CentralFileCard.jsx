import { FileText, Download, Eye } from "lucide-react";

export default function CentralFileCard({ file }) {
  if (!file) return null;

  const {
    title = "เอกสาร",
    filename = "-",
    url = "#",
    color = "#38bdf8",   // fallback สีฟ้า premium
    bg = "rgba(56,189,248,0.15)",
  } = file;

  return (
    <div
      className="
        group relative
        bg-slate-900/60 backdrop-blur-xl
        border border-slate-700/50
        rounded-3xl p-6
        shadow-xl shadow-black/40
        transition-all duration-300
        hover:-translate-y-1
        hover:shadow-2xl hover:shadow-blue-500/10
        hover:border-blue-400/40
      "
    >
      {/* ===== Header ===== */}
      <div className="flex items-center gap-4 mb-5">
        {/* Icon */}
        <div
          className="
            w-14 h-14 flex items-center justify-center rounded-2xl
            border border-slate-700/50
            shadow-md
            transition-all duration-300
            group-hover:scale-110
          "
          style={{
            backgroundColor: bg,
            color: color,
          }}
        >
          <FileText className="w-6 h-6" />
        </div>

        <div className="min-w-0">
          <h3 className="text-lg font-semibold text-white truncate">
            {title}
          </h3>
          <p className="text-sm text-slate-400 truncate">
            {filename}
          </p>
        </div>
      </div>

      {/* ===== Divider ===== */}
      <div className="h-px bg-gradient-to-r from-transparent via-slate-700/60 to-transparent mb-5" />

      {/* ===== Actions ===== */}
      <div className="flex gap-3">
        {/* View */}
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="
            flex-1 inline-flex items-center justify-center gap-2
            px-4 py-2.5
            text-sm font-semibold text-white
            rounded-xl
            bg-gradient-to-r from-blue-600 to-blue-700
            shadow-lg shadow-blue-900/40
            transition-all duration-300
            hover:from-blue-500 hover:to-blue-600
            hover:shadow-xl hover:shadow-blue-500/40
            hover:scale-[1.03]
          "
        >
          <Eye className="w-4 h-4" />
          ดูไฟล์
        </a>

        {/* Download */}
        <a
          href={url}
          download
          className="
            flex-1 inline-flex items-center justify-center gap-2
            px-4 py-2.5
            text-sm font-semibold
            text-slate-200
            rounded-xl
            bg-slate-800/80
            border border-slate-700/60
            transition-all duration-300
            hover:bg-slate-700/80
            hover:text-white
            hover:scale-[1.03]
          "
        >
          <Download className="w-4 h-4" />
          ดาวน์โหลด
        </a>
      </div>

      {/* ===== Subtle Glow ===== */}
      <div
        className="
          pointer-events-none
          absolute inset-0 rounded-3xl
          opacity-0 group-hover:opacity-100
          transition-opacity duration-500
          bg-gradient-to-br from-blue-500/10 via-transparent to-purple-500/10
        "
      />
    </div>
  );
}
