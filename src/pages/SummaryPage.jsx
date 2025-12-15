import { ClipboardCheck } from "lucide-react";

import Stepper from "../components/committee/Stepper";
import InfoBox from "../components/committee/InfoBox";
import WinnerInfoCard from "../components/committee/WinnerInfoCard";
import WorkDurationForm from "../components/committee/WorkDurationForm";
import DocumentAttachBox from "../components/committee/DocumentAttachBox";
import SubmitSummaryBar from "../components/committee/SubmitSummaryBar";

// ================= MOCK DATA =================
const WINNER = {
  name: "บริษัท AAA จำกัด",
  price: 22500,
};

const MEDIAN_PRICE = 22014.72;

export default function SummaryPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 pb-32 relative overflow-hidden">
      {/* ===== Background Glow ===== */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-700" />
      </div>

      <div className="relative z-10">
        <Stepper activeStep={3} />

        {/* ===== Title ===== */}
        <div className="flex justify-center mt-6">
          <div className="flex flex-col items-center gap-3">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="absolute inset-0 bg-indigo-500 rounded-2xl blur-xl opacity-50" />
                <div className="relative p-3 bg-gradient-to-br from-indigo-600 to-indigo-700 rounded-2xl shadow-xl shadow-indigo-900/40">
                  <ClipboardCheck className="w-7 h-7 text-white" />
                </div>
              </div>

              <h1 className="text-3xl font-extrabold text-white tracking-wide">
                สรุปผลการพิจารณา
              </h1>
            </div>

            <div className="w-48 h-1.5 bg-gradient-to-r from-transparent via-indigo-500 to-transparent rounded-full" />
          </div>
        </div>

        {/* ===== Content Card ===== */}
        <div
          className="
            max-w-4xl mx-auto mt-8
            bg-slate-800/60 backdrop-blur-xl
            border border-slate-700/50
            rounded-3xl
            shadow-2xl shadow-black/40
            p-6 md:p-8
            space-y-6
          "
        >
          {/* Winner */}
          <WinnerInfoCard winner={WINNER} />

          {/* Median Price */}
          <InfoBox value={MEDIAN_PRICE.toLocaleString()} />

          {/* Duration */}
          <WorkDurationForm />

          {/* Attachment */}
          <DocumentAttachBox />
        </div>
      </div>

      {/* ===== Submit Bar ===== */}
      <SubmitSummaryBar
        onBack={() => history.back()}
        onSubmit={() => alert("บันทึกผลสำเร็จ")}
      />
    </div>
  );
}
