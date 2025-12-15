import { FolderDown } from "lucide-react";
import CentralFileCard from "./CentralFileCard";

export default function CentralFilesSection({ files = [] }) {
  const isEmpty = !Array.isArray(files) || files.length === 0;

  return (
    <div className="max-w-6xl mx-auto mt-14 px-4">

      {/* ===== Header ===== */}
      <div className="mb-8">
        <h2
          className="
            flex items-center gap-4
            text-2xl font-bold tracking-wide text-white
          "
        >
          <span
            className="
              p-3 rounded-xl
              bg-blue-500/15 text-blue-400
              border border-blue-400/30
              shadow-md shadow-blue-500/20
            "
          >
            <FolderDown className="w-6 h-6" />
          </span>
          ไฟล์กลางสำหรับประกอบการพิจารณา
        </h2>

        <p className="text-slate-400 mt-3 text-sm max-w-3xl">
          เอกสารสำคัญที่เกี่ยวข้องกับการประกวดราคา เช่น TOR,
          รายละเอียดงาน และราคากลาง
        </p>
      </div>

      {/* ===== Empty State ===== */}
      {isEmpty && (
        <div
          className="
            flex flex-col items-center justify-center
            text-center
            bg-slate-900/60 backdrop-blur-xl
            border border-slate-700/50
            rounded-3xl p-10
            shadow-xl shadow-black/40
            animate-fadeIn
          "
        >
          <div
            className="
              mb-4
              p-4 rounded-2xl
              bg-slate-800/60
              border border-slate-700/50
              text-slate-400
            "
          >
            <FolderDown className="w-10 h-10" />
          </div>

          <p className="text-slate-300 font-semibold">
            ยังไม่มีเอกสารกลางในขั้นตอนนี้
          </p>
          <p className="text-slate-500 text-sm mt-1">
            เมื่อมีการอัปโหลดเอกสาร ระบบจะแสดงในส่วนนี้
          </p>
        </div>
      )}

      {/* ===== Files Grid ===== */}
      {!isEmpty && (
        <div
          className="
            grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3
            gap-8
          "
        >
          {files.map((file, index) => (
            <div
              key={index}
              className="
                transition-all duration-300
                hover:-translate-y-1
              "
            >
              <CentralFileCard file={file} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
