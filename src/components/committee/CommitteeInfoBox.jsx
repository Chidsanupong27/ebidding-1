import { MailCheck, ShieldCheck, KeyRound } from "lucide-react";

export default function CommitteeInfoBox() {
  return (
    <div className="max-w-6xl mx-auto mt-6 px-2 animate-fade-up">
      <div
        className="
          relative overflow-hidden
          bg-gradient-to-br from-slate-800/80 to-slate-900/90
          border border-slate-700/50
          rounded-2xl p-6
          shadow-2xl shadow-black/40
          backdrop-blur-md
        "
      >
        {/* Glow Decoration */}
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-emerald-500/10 rounded-full blur-3xl" />

        <div className="relative z-10 space-y-4 text-slate-300 text-sm leading-relaxed">
          {/* Title */}
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-blue-500/20 text-blue-400 shadow-lg shadow-blue-500/30">
              <MailCheck size={20} strokeWidth={2.5} />
            </div>
            <h3 className="text-base font-bold text-slate-100 tracking-wide">
              ขั้นตอนหลังการยืนยันคณะกรรมการ
            </h3>
          </div>

          {/* Step 1 */}
          <div className="flex items-start gap-3">
            <ShieldCheck
              size={18}
              className="text-emerald-400 mt-0.5"
              strokeWidth={2.5}
            />
            <p>
              เมื่อกด <span className="text-white font-semibold">“ยืนยัน”</span>{" "}
              ระบบจะส่ง{" "}
              <span className="text-blue-300 font-semibold">อีเมลแจ้งเตือน</span>{" "}
              ไปยังคณะกรรมการที่คุณเลือกทุกคน
              เพื่อยืนยันว่าตำแหน่งนั้นเป็นความรับผิดชอบของเขา
            </p>
          </div>

          {/* Step 2 */}
          <div className="flex items-start gap-3">
            <KeyRound
              size={18}
              className="text-amber-400 mt-0.5"
              strokeWidth={2.5}
            />
            <p>
              หลังจากคณะกรรมการ{" "}
              <span className="text-white font-semibold">
                ทุกคนยืนยันรับหน้าที่
              </span>{" "}
              แล้ว ระบบจะออก{" "}
              <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-300 font-bold text-xs mx-1">
                รหัสยืนยัน 5 หลัก
              </span>
              เพื่อใช้ในขั้นตอนถัดไปก่อนเข้าสู่หน้าสถานะการเสนอราคา
            </p>
          </div>
        </div>

        {/* Subtle Shine */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -skew-x-12 translate-x-[-200%] hover:translate-x-[200%] transition-transform duration-1000" />
      </div>
    </div>
  );
}
