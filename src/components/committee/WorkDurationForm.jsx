import { useState } from "react";
import { differenceInCalendarDays, isAfter } from "date-fns";
import { CalendarDays, Clock } from "lucide-react";

export default function WorkDurationForm({ value, onChange }) {
  const [startDate, setStartDate] = useState(value?.startDate || "");
  const [endDate, setEndDate] = useState(value?.endDate || "");
  const [error, setError] = useState("");

  const emitChange = (next) => {
    onChange?.(next);
  };

  const handleStartChange = (v) => {
    setStartDate(v);
    emitChange({ startDate: v, endDate });
  };

  const handleEndChange = (v) => {
    setEndDate(v);
    emitChange({ startDate, endDate: v });
  };

  const validate = () => {
    if (!startDate || !endDate) {
      setError("กรุณาระบุวันที่เริ่มและสิ้นสุดงาน");
      return;
    }
    if (isAfter(new Date(startDate), new Date(endDate))) {
      setError("วันที่สิ้นสุดต้องมากกว่าวันที่เริ่มงาน");
      return;
    }
    setError("");
  };

  const duration =
    startDate && endDate
      ? differenceInCalendarDays(
          new Date(endDate),
          new Date(startDate)
        ) + 1
      : null;

  return (
    <div
      className="
        relative overflow-hidden
        bg-slate-900/80 backdrop-blur-xl
        border border-slate-700/50
        rounded-3xl
        p-6
        shadow-2xl shadow-black/60
      "
    >
      {/* Glow */}
      <div className="absolute -top-16 -right-16 w-48 h-48 bg-emerald-500/10 blur-3xl rounded-full" />

      {/* Header */}
      <div className="flex items-center gap-3 mb-5 relative z-10">
        <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-400/30">
          <CalendarDays className="w-6 h-6 text-emerald-400" />
        </div>
        <h3 className="text-lg font-bold text-white tracking-wide">
          ระยะเวลาดำเนินการ
        </h3>
      </div>

      {/* Date Inputs */}
      <div className="grid md:grid-cols-2 gap-4 relative z-10">
        <div>
          <label className="text-sm text-slate-300">
            วันที่เริ่มงาน <span className="text-red-400">*</span>
          </label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => handleStartChange(e.target.value)}
            onBlur={validate}
            className="
              mt-1 w-full p-3
              rounded-xl
              bg-slate-800/60
              border border-slate-700/50
              text-slate-100
              focus:outline-none
              focus:ring-2 focus:ring-emerald-500/40
              focus:border-emerald-500
              transition
            "
          />
        </div>

        <div>
          <label className="text-sm text-slate-300">
            วันที่สิ้นสุดงาน <span className="text-red-400">*</span>
          </label>
          <input
            type="date"
            value={endDate}
            onChange={(e) => handleEndChange(e.target.value)}
            onBlur={validate}
            className="
              mt-1 w-full p-3
              rounded-xl
              bg-slate-800/60
              border border-slate-700/50
              text-slate-100
              focus:outline-none
              focus:ring-2 focus:ring-emerald-500/40
              focus:border-emerald-500
              transition
            "
          />
        </div>
      </div>

      {/* Duration Result */}
      {duration !== null && !error && (
        <div
          className="
            mt-4 flex items-center gap-2
            text-sm font-semibold
            text-emerald-400
            bg-emerald-500/10
            border border-emerald-400/30
            px-4 py-2 rounded-xl
            w-fit
            relative z-10
            animate-fadeIn
          "
        >
          <Clock className="w-4 h-4" />
          ระยะเวลาดำเนินการทั้งหมด: {duration} วัน
        </div>
      )}

      {/* Error */}
      {error && (
        <div
          className="
            mt-4
            text-sm text-red-400
            bg-red-500/10
            border border-red-400/30
            px-4 py-2 rounded-xl
            relative z-10
            animate-shake
          "
        >
          {error}
        </div>
      )}

      {/* Note */}
      <p className="text-xs text-slate-500 mt-3 relative z-10">
        * เวลาสิ้นสุดงานถูกกำหนดเป็น 23:59 อัตโนมัติ
      </p>
    </div>
  );
}
