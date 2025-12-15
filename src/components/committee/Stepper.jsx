export default function Stepper({ activeStep = 1 }) {
  const steps = [
    { id: 1, label: "เลือกคณะกรรมการ" },
    { id: 2, label: "สถานะการเสนอราคา" },
    { id: 3, label: "เลือกผู้ชนะ" },
  ];

  return (
    <div className="relative max-w-6xl mx-auto mt-6 mb-2 px-4">
      {/* Glow background */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-blue-500/10 blur-3xl rounded-3xl" />

      {/* Container */}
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
        <div className="flex items-center justify-between relative">
          {/* Progress line */}
          <div className="absolute left-0 right-0 top-1/2 h-[2px] -translate-y-1/2 bg-slate-700/60" />
          <div
            className="absolute left-0 top-1/2 h-[2px] -translate-y-1/2
                       bg-gradient-to-r from-blue-500 to-emerald-500
                       transition-all duration-500"
            style={{
              width: `${((activeStep - 1) / (steps.length - 1)) * 100}%`,
            }}
          />

          {steps.map((step) => {
            const isActive = step.id === activeStep;
            const isDone = step.id < activeStep;

            return (
              <div
                key={step.id}
                className="relative z-10 flex flex-col items-center gap-2"
              >
                {/* Step circle */}
                <div
                  className={`
                    relative w-11 h-11 rounded-full
                    flex items-center justify-center
                    font-bold text-sm
                    transition-all duration-300
                    ${
                      isActive
                        ? "bg-gradient-to-br from-blue-500 to-blue-700 text-white shadow-lg shadow-blue-500/40 scale-110"
                        : isDone
                        ? "bg-gradient-to-br from-emerald-500 to-emerald-700 text-white shadow-md shadow-emerald-500/30"
                        : "bg-slate-800 text-slate-400 border border-slate-700"
                    }
                  `}
                >
                  {step.id}

                  {/* Active glow */}
                  {isActive && (
                    <div className="absolute inset-0 rounded-full bg-blue-500/40 blur-xl animate-pulse" />
                  )}
                </div>

                {/* Label */}
                <span
                  className={`
                    text-xs md:text-sm font-semibold tracking-wide
                    transition-colors
                    ${
                      isActive
                        ? "text-blue-400"
                        : isDone
                        ? "text-emerald-400"
                        : "text-slate-500"
                    }
                  `}
                >
                  {step.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
