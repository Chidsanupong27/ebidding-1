import { Eye, Download, File, Building2, RefreshCcw } from "lucide-react";

export default function CompanyCard({
  company,
  isRecommended,
  medianPrice,
  onRequestReprice,
}) {
  // parse number เผื่อราคามี comma
  const median = Number(String(medianPrice).replace(/,/g, ""));
  const price = Number(String(company.price).replace(/,/g, ""));

  // เงื่อนไขขอปรับราคาใหม่
  const shouldReprice =
    price > median && !company.status.includes("ปรับราคาใหม่");

  const statusStyle = () => {
    if (company.status.includes("ปรับราคาใหม่"))
      return "text-purple-400 bg-purple-500/15 border-purple-400/30";
    if (company.status === "ส่งสำเร็จ")
      return "text-emerald-400 bg-emerald-500/15 border-emerald-400/30";
    if (company.status === "รอเสนอราคา")
      return "text-yellow-400 bg-yellow-500/15 border-yellow-400/30";
    return "text-blue-400 bg-blue-500/15 border-blue-400/30";
  };

  return (
    <div
      className="
        group relative overflow-hidden
        bg-slate-900/70 backdrop-blur-xl
        border border-slate-700/50
        rounded-3xl p-6
        shadow-xl shadow-black/40
        transition-all duration-300
        hover:shadow-2xl hover:shadow-blue-500/10
        hover:border-blue-400/40
      "
    >
      {/* Accent Line */}
      <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-blue-500 to-blue-700 opacity-80" />

      {/* ===== Header ===== */}
      <div className="flex items-center gap-4 mb-4">
        <div
          className="
            p-3 rounded-xl
            bg-blue-500/15 text-blue-400
            border border-blue-400/30
            shadow-md
            transition-all duration-300
            group-hover:scale-110
            group-hover:shadow-blue-500/30
          "
        >
          <Building2 size={22} />
        </div>

        <div className="min-w-0">
          <h2 className="text-lg font-bold text-white tracking-wide flex items-center gap-2">
            {company.name}

            {isRecommended && (
              <span
                className="
                  px-2 py-0.5 text-xs font-semibold
                  rounded-md
                  bg-yellow-500/15 text-yellow-400
                  border border-yellow-400/30
                "
              >
                ⭐ แนะนำ
              </span>
            )}
          </h2>

          <p className="text-xs text-slate-400">
            ผู้เสนอราคาครั้งนี้
          </p>
        </div>
      </div>

      {/* ===== Price ===== */}
      <p className="text-slate-300 text-sm">
        ราคาเสนอ :
        <span className="ml-2 text-lg font-semibold text-blue-400">
          {price.toLocaleString()} บาท
        </span>
      </p>

      {/* ===== Status ===== */}
      <div className="mt-2 flex items-center gap-2 text-sm">
        <span className="text-slate-400">สถานะ :</span>
        <span
          className={`
            px-2.5 py-1 rounded-md font-medium border
            ${statusStyle()}
          `}
        >
          {company.status}
        </span>
      </div>

      {/* ===== Reprice Button ===== */}
      {shouldReprice && (
        <button
          onClick={() => onRequestReprice(company)}
          className="
            mt-4 w-full
            flex items-center justify-center gap-2
            px-4 py-2.5 rounded-xl
            text-sm font-semibold
            text-red-400
            bg-red-500/10 border border-red-400/30
            transition-all duration-300
            hover:bg-red-500/20
            hover:shadow-lg hover:shadow-red-500/20
            hover:-translate-y-0.5
          "
        >
          <RefreshCcw size={16} />
          ขอปรับราคาใหม่
        </button>
      )}

      {/* ===== Files ===== */}
      {company.files && company.files.length > 0 && (
        <div className="mt-6">
          <p className="text-sm font-semibold text-slate-300 mb-3">
            ไฟล์ที่อัปโหลดแล้ว
          </p>

          <div className="space-y-2">
            {company.files.map((file, index) => (
              <div
                key={index}
                className="
                  flex items-center justify-between
                  bg-slate-800/60
                  border border-slate-700/50
                  rounded-xl px-4 py-2
                  transition-all duration-300
                  hover:border-blue-400/40
                "
              >
                <div className="flex items-center gap-2 min-w-0">
                  <File size={18} className="text-slate-400" />
                  <span className="text-sm text-slate-200 truncate">
                    {file.name}
                  </span>
                </div>

                <div className="flex items-center gap-3 text-xs">
                  <button
                    className="
                      flex items-center gap-1
                      text-blue-400 hover:text-blue-300
                      transition
                    "
                  >
                    <Eye size={14} /> ดู
                  </button>
                  <button
                    className="
                      flex items-center gap-1
                      text-emerald-400 hover:text-emerald-300
                      transition
                    "
                  >
                    <Download size={14} /> ดาวน์โหลด
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
