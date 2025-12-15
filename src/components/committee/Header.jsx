import { FileCheck } from "lucide-react";

export default function Header() {
  return (
    <div className="relative max-w-6xl mx-auto mt-8 mb-6 px-4">
      {/* Glow background */}
      <div
        className="
          absolute inset-0
          bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-blue-500/10
          blur-3xl rounded-3xl
        "
      />

      {/* Content */}
      <div
        className="
          relative
          bg-slate-900/70 backdrop-blur-xl
          border border-slate-700/60
          rounded-3xl
          px-8 py-6
          shadow-2xl shadow-black/50
        "
      >
        <div className="flex flex-col items-center gap-4">
          {/* Icon */}
          <div className="relative">
            <div className="absolute inset-0 bg-blue-500/30 blur-xl rounded-full" />
            <div className="relative p-4 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl shadow-lg">
              <FileCheck className="w-9 h-9 text-white" />
            </div>
          </div>

          {/* Title */}
          <h1
            className="
              text-3xl md:text-4xl font-extrabold tracking-wide text-center
              bg-gradient-to-r from-blue-400 via-sky-300 to-blue-400
              bg-clip-text text-transparent
            "
          >
            เลือกคณะกรรมการในการเปิดซอง
          </h1>

          {/* Subtitle */}
          <p className="text-sm text-slate-400 text-center max-w-xl">
            กรุณาระบุรายชื่อคณะกรรมการให้ครบถ้วน  
            เพื่อดำเนินกระบวนการเปิดซองและพิจารณาผลอย่างเป็นทางการ
          </p>

          {/* Divider */}
          <div className="mt-2 h-[2px] w-40 rounded-full bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-70" />
        </div>
      </div>
    </div>
  );
}
