import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

// import Stepper from "../components/committee/Stepper";
import InfoBox from "../components/committee/InfoBox";
import WinnerSelectCard from "../components/committee/WinnerSelectCard";
import WarningBox from "../components/committee/WarningBox";
import { Trophy } from "lucide-react";

export default function WinnerSelectPage() {
  const { id } = useParams();

  const navigate = useNavigate();

  const medianPrice = 22014.72;

  // Mock data
  const companies = [
    { id: 1, name: "บริษัท AAA จำกัด", price: 18500, status: "ส่งสำเร็จ" },
    { id: 2, name: "บริษัท BBB จำกัด", price: 19000, status: "ส่งสำเร็จ" },
    { id: 3, name: "บริษัท CCC จำกัด", price: 25000, status: "ส่งสำเร็จ" },
  ];

  const validVendors = companies.filter((c) => c.price < medianPrice);
  const autoWinner = validVendors.length === 1 ? validVendors[0].id : null;

  const [selectedWinner, setSelectedWinner] = useState(autoWinner);
  const [reason, setReason] = useState("");
  const [showReasonPopup, setShowReasonPopup] = useState(false);

  const handleConfirmWinner = () => {
    const winner = companies.find((c) => c.id === selectedWinner);

    if (validVendors.length > 1 && reason.trim() === "") {
      setShowReasonPopup(true);
      return;
    }

    alert(`บันทึกผลสำเร็จ!
ผู้ชนะ: ${winner?.name}
เหตุผล: ${reason || "ไม่ต้องระบุ"}`);

    navigate(`/committee/summary/${id}`);
  };

  const handleSubmitReason = () => {
    if (reason.trim() === "") return;
    setShowReasonPopup(false);
    handleConfirmWinner();
  };

  const isWinnerValid =
    selectedWinner !== null &&
    validVendors.length > 0 &&
    validVendors.some((v) => v.id === selectedWinner);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 pb-24 relative overflow-hidden">
      {/* Glow Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="relative z-10">
        {/* <Stepper activeStep={3} /> */}

        {/* ===== Header ===== */}
        <div className="text-center mt-6">
          <div className="flex justify-center items-center gap-3">
            <div className="p-3 bg-emerald-500/20 rounded-2xl">
              <Trophy className="w-7 h-7 text-emerald-400" />
            </div>
            <h1 className="text-3xl font-extrabold text-white tracking-wide">
              เลือกผู้ชนะการเสนอราคา
            </h1>
          </div>
          <div className="w-32 h-1 bg-gradient-to-r from-emerald-400 to-emerald-600 mx-auto mt-4 rounded-full" />
        </div>

        {/* ===== Median Price ===== */}
        <div className="max-w-4xl mx-auto mt-10">
          <InfoBox
            label="ราคากลาง"
            value={medianPrice.toLocaleString()}
            unit="บาท"
            description="ใช้เป็นเกณฑ์ในการพิจารณาผู้ชนะ"
          />
        </div>

        {/* ===== Companies ===== */}
        <div className="max-w-6xl mx-auto mt-10 grid gap-6">
          {companies.map((c) => (
            <WinnerSelectCard
              key={c.id}
              company={c}
              selected={selectedWinner}
              onSelect={() => setSelectedWinner(c.id)}
            />
          ))}
        </div>

        {/* ===== Warning ===== */}
        {validVendors.length === 0 && (
          <WarningBox
            variant="error"
            title="ไม่สามารถคัดเลือกผู้ชนะได้"
            message="ไม่มีบริษัทใดเสนอราคาต่ำกว่าราคากลาง ต้องประกวดใหม่หรือยกเลิก"
          />
        )}

        {/* ===== Action Buttons ===== */}
        <div className="max-w-6xl mx-auto mt-14 flex flex-col sm:flex-row justify-between gap-4">
          <button className="px-6 py-3 rounded-xl font-semibold text-slate-300 bg-slate-800/80 border border-slate-700 hover:bg-slate-700 transition">
            ยกเลิกประกวด
          </button>

          <button className="px-6 py-3 rounded-xl font-semibold text-yellow-300 bg-yellow-500/10 border border-yellow-500/30 hover:bg-yellow-500/20 transition">
            ประกวดใหม่
          </button>

          <button
            disabled={!isWinnerValid}
            onClick={handleConfirmWinner}
            className={`px-6 py-3 rounded-xl font-semibold transition
              ${
                isWinnerValid
                  ? "bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-900/40"
                  : "bg-slate-700 text-slate-400 cursor-not-allowed"
              }
            `}
          >
            ยืนยันผู้ชนะ
          </button>
        </div>
      </div>

      {/* ===== Reason Modal ===== */}
      {showReasonPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-md"
            onClick={() => setShowReasonPopup(false)}
          />

          <div
            className="
              relative z-10
              w-full max-w-md mx-4
              bg-slate-900/80 backdrop-blur-xl
              border border-slate-700/50
              rounded-3xl
              p-6
              shadow-2xl shadow-black/60
              animate-fadeIn
            "
          >
            <h3 className="text-xl font-bold text-white mb-3">
              กรุณาระบุเหตุผล
            </h3>

            <textarea
              className="
                w-full min-h-[120px]
                bg-slate-800/70
                border border-slate-700
                rounded-xl
                p-3
                text-slate-200
                placeholder:text-slate-500
                focus:ring-2 focus:ring-emerald-500
                focus:outline-none
              "
              placeholder="โปรดอธิบายเหตุผลในการเลือกบริษัทนี้..."
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            />

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => {
                  setShowReasonPopup(false);
                  setReason("");
                }}
                className="px-4 py-2 rounded-xl bg-slate-700 hover:bg-slate-600 text-slate-200 transition"
              >
                ยกเลิก
              </button>

              <button
                onClick={handleSubmitReason}
                disabled={reason.trim() === ""}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white transition disabled:opacity-40"
              >
                บันทึกเหตุผล
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
