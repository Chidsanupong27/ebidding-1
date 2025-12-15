import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import Header from "../components/committee/Header";
import CommitteeSelector from "../components/committee/CommitteeSelector";
import WorkModeBadge from "../components/committee/WorkModeBadge";
import ValidationAlert from "../components/committee/ValidationAlert";
import CommitteeInfoBox from "../components/committee/CommitteeInfoBox";
import Button from "../components/committee/Button";
import getCommitteeConfig from "../components/committee/CommitteeConfig";

export default function CommitteePage() {
  const navigate = useNavigate();
  const { id } = useParams(); // ✅ รับ id จาก URL

  // 🔍 debug (เอาออกได้ทีหลัง)
  console.log("Committee Page ID:", id);

  // ===== mock backend (อนาคตเปลี่ยนเป็น fetch ด้วย id) =====
  const backendData = {
    mode: "urgent",
    amount: 222,
  };

  const config = getCommitteeConfig(backendData);

  const [selected, setSelected] = useState({
    manager: "นาย A เจ้าของงาน",
  });

  const [touchedSubmit, setTouchedSubmit] = useState(false);

  const handleUpdate = (key, value) => {
    setSelected((prev) => ({ ...prev, [key]: value }));
  };

  // ===== Validation =====
  const requiredFields = config.roles
    .filter((r) => r.required)
    .map((r) => r.key);

  const missing = requiredFields.filter((k) => !selected[k]);
  const hasError = missing.length > 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black text-slate-200 relative overflow-hidden">
      {/* Ambient Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-blue-500/10 blur-3xl rounded-full" />
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-emerald-500/10 blur-3xl rounded-full" />
      </div>

      {/* Header */}
      <Header />

      {/* 🔖 แสดง ID (เอาออกได้) */}
      <div className="max-w-6xl mx-auto px-6 mt-2 text-sm text-slate-400">
        Committee ID: <span className="text-emerald-400 font-medium">{id}</span>
      </div>

      {/* Mode / Value */}
      <WorkModeBadge mode={config.mode} amount={config.amount} />

      {/* Info */}
      <CommitteeInfoBox />

      {/* Validation */}
      <ValidationAlert show={touchedSubmit && hasError} />

      {/* Selector */}
      <CommitteeSelector
        config={config}
        selected={selected}
        onChange={handleUpdate}
      />

      {/* ===== Bottom Action Bar ===== */}
      <div className="fixed bottom-0 left-0 w-full z-50">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-emerald-500/10 to-blue-500/10 blur-xl" />

          <div className="relative backdrop-blur-xl bg-slate-900/80 border-t border-white/10">
            <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
              {/* Back */}
              <button
                onClick={() => navigate(-1)}
                className="text-slate-300 hover:text-white transition"
              >
                ← ย้อนกลับ
              </button>

              {/* Confirm */}
              <button
                onClick={() => {
                  setTouchedSubmit(true);
                  if (hasError) return;

                  alert(`บันทึกคณะกรรมการสำหรับงาน ID ${id} สำเร็จ`);
                  
                  // 🔜 ตัวอย่างไปหน้าถัดไปพร้อม id
                  navigate(`/Committee/verify/${id}`);
                }}
                className={`
                  px-8 py-3 rounded-xl font-semibold tracking-wide
                  transition-all duration-300
                  ${
                    touchedSubmit && hasError
                      ? "bg-slate-600 text-slate-300 cursor-not-allowed"
                      : `
                        bg-gradient-to-r from-emerald-600 via-emerald-500 to-emerald-600
                        text-white
                        hover:from-emerald-500 hover:to-emerald-700
                        shadow-lg shadow-emerald-500/30
                        hover:-translate-y-0.5
                      `
                  }
                `}
              >
                ยืนยันการเลือกคณะกรรมการ
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Spacer */}
      <div className="h-28" />
    </div>
  );
}
