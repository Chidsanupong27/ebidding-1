import { FileUp, FileText, CheckCircle, XCircle } from "lucide-react";
import { useState } from "react";

export default function DocumentAttachBox() {
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");

  const MAX_SIZE_MB = 10;

  function handleFileChange(e) {
    const selected = e.target.files?.[0];
    if (!selected) return;

    if (selected.size > MAX_SIZE_MB * 1024 * 1024) {
      setError(`ไฟล์ต้องมีขนาดไม่เกิน ${MAX_SIZE_MB} MB`);
      e.target.value = "";
      setFile(null);
      return;
    }

    setError("");
    setFile(selected);
  }

  return (
    <div
      className="
        relative overflow-hidden
        bg-slate-900/80 backdrop-blur-xl
        border border-slate-700/50
        rounded-3xl p-6
        shadow-2xl shadow-black/60
      "
    >
      {/* Glow */}
      <div className="absolute -top-14 -left-14 w-48 h-48 bg-blue-500/10 blur-3xl rounded-full" />

      {/* Header */}
      <div className="flex items-center gap-3 mb-4 relative z-10">
        <div className="p-3 rounded-xl bg-blue-500/15 border border-blue-400/30">
          <FileUp className="w-6 h-6 text-blue-400" />
        </div>
        <h3 className="text-lg font-bold text-white tracking-wide">
          เอกสารแนบเพิ่มเติม
        </h3>
      </div>

      {/* Upload Area */}
      <label
        htmlFor="extra-document"
        className="
          relative z-10
          flex items-center gap-4 p-4
          rounded-2xl cursor-pointer
          bg-slate-800/60
          border border-slate-700/50
          hover:border-blue-400/50
          hover:bg-slate-800/80
          transition-all duration-300
          group
        "
      >
        <div
          className="
            p-3 rounded-xl
            bg-blue-500/15
            border border-blue-400/30
            group-hover:scale-110
            transition
          "
        >
          <FileUp className="w-5 h-5 text-blue-400" />
        </div>

        <div className="flex-1 min-w-0">
          <p className="text-slate-200 font-medium">
            เลือกไฟล์แนบ (PDF)
          </p>
          <p className="text-xs text-slate-500">
            ขนาดไม่เกิน {MAX_SIZE_MB} MB
          </p>
        </div>

        <input
          id="extra-document"
          type="file"
          accept="application/pdf"
          onChange={handleFileChange}
          className="hidden"
        />
      </label>

      {/* File Preview */}
      {file && !error && (
        <div
          className="
            mt-4 flex items-center gap-3
            px-4 py-3 rounded-xl
            bg-emerald-500/10
            border border-emerald-400/30
            text-sm text-emerald-400
            animate-fadeIn
            relative z-10
          "
        >
          <CheckCircle className="w-5 h-5 shrink-0" />
          <FileText className="w-4 h-4 shrink-0" />
          <span className="truncate">{file.name}</span>
        </div>
      )}

      {/* Error */}
      {error && (
        <div
          className="
            mt-4 flex items-center gap-2
            px-4 py-3 rounded-xl
            bg-red-500/10
            border border-red-400/30
            text-sm text-red-400
            animate-shake
            relative z-10
          "
        >
          <XCircle className="w-5 h-5" />
          {error}
        </div>
      )}

      {/* Footer Note */}
      <p className="text-xs text-slate-500 mt-3 relative z-10">
        * รองรับเฉพาะไฟล์ PDF เท่านั้น
      </p>
    </div>
  );
}
