import { CheckCircle, Clock, XCircle, Eye } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Button from "../components/committee/Button";

export default function CommitteeVerifyPage() {
  const navigate = useNavigate();

  // 🔧 MOCK DATA (พร้อมต่อ backend)
  const data = {
    biddingId: 319,
    summary: {
      approved: 4,
      rejected: 0,
      pending: 0,
      total: 4,
    },
    committees: [
      {
        roleName: "Head Cell",
        name: "นาย aaaaa aaaa",
        status: "approved",
        approvedAt: "21/11/2568 13:32",
      },
      {
        roleName: "B4",
        name: "นาย bbbbbb bbbb",
        status: "approved",
        approvedAt: "21/11/2568 14:17",
      },
      {
        roleName: "Engineer",
        name: "นาย bbbb cccc",
        status: "approved",
        approvedAt: "24/11/2568 08:53",
      },
      {
        roleName: "Senior Engineer",
        name: "นาย rrrr yyy",
        status: "approved",
        approvedAt: "24/11/2568 09:11",
      },
    ],
  };

  const progressPercent =
    (data.summary.approved / data.summary.total) * 100;

  const StatusBadge = ({ status }) => {
    if (status === "approved") {
      return (
        <span className="flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold
          bg-emerald-500/15 text-emerald-400 border border-emerald-400/30">
          <CheckCircle size={14} /> Approved
        </span>
      );
    }
    if (status === "rejected") {
      return (
        <span className="flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold
          bg-red-500/15 text-red-400 border border-red-400/30">
          <XCircle size={14} /> Rejected
        </span>
      );
    }
    return (
      <span className="flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold
        bg-yellow-500/15 text-yellow-400 border border-yellow-400/30">
        <Clock size={14} /> Pending
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-12 px-4">
      <div className="max-w-3xl mx-auto">

        {/* ===== Header ===== */}
        <div className="mb-8 flex items-center justify-between">
          <h1 className="flex items-center gap-3 text-2xl font-bold text-white tracking-wide">
            <Eye className="text-emerald-400" />
            สถานะการอนุมัติ
          </h1>
          <span className="text-sm text-slate-400">
            Bidding ID : {data.biddingId}
          </span>
        </div>

        {/* ===== Main Card ===== */}
        <div className="
          bg-slate-800/60 backdrop-blur-xl border border-slate-700/50
          rounded-3xl shadow-2xl shadow-black/40 p-6
        ">

          {/* ===== Progress ===== */}
          <div className="mb-6">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-slate-300 font-medium">
                ความคืบหน้าการอนุมัติ
              </span>
              <span className="text-emerald-400 font-semibold">
                {data.summary.approved}/{data.summary.total} อนุมัติแล้ว
              </span>
            </div>

            <div className="h-2 rounded-full bg-slate-700 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-emerald-400 to-emerald-600
                  transition-all duration-700 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* ===== Legend ===== */}
          <div className="flex gap-4 text-xs mb-5">
            <span className="flex items-center gap-1 text-emerald-400">● อนุมัติ</span>
            <span className="flex items-center gap-1 text-red-400">● ปฏิเสธ</span>
            <span className="flex items-center gap-1 text-yellow-400">● รอดำเนินการ</span>
          </div>

          {/* ===== Committee List ===== */}
          <div className="space-y-3 max-h-[50vh] overflow-y-auto pr-1">
            {data.committees.map((c, index) => (
              <div
                key={index}
                className="
                  group flex justify-between items-center
                  bg-slate-900/60 border border-slate-700/50
                  rounded-2xl p-4
                  transition-all duration-300
                  hover:border-emerald-400/40
                  hover:shadow-lg hover:shadow-emerald-500/10
                "
              >
                <div>
                  <div className="text-white font-semibold">
                    {c.roleName}
                  </div>
                  <div className="text-sm text-slate-400">
                    {c.name}
                  </div>
                  <div className="text-xs text-slate-500 mt-1">
                    ⏱ {c.approvedAt}
                  </div>
                </div>

                <StatusBadge status={c.status} />
              </div>
            ))}
          </div>

          {/* ===== Summary ===== */}
          <div className="mt-6 pt-4 border-t border-slate-700/50
            flex justify-center gap-6 text-sm font-medium">
            <span className="text-emerald-400">
              ✔ {data.summary.approved} อนุมัติ
            </span>
            <span className="text-red-400">
              ✖ {data.summary.rejected} ไม่อนุมัติ
            </span>
            <span className="text-yellow-400">
              ⏳ {data.summary.pending} รอดำเนินการ
            </span>
          </div>

          {/* ===== Back Button ===== */}
          <div className="mt-8 flex justify-center">
            <div onClick={() => navigate(-1)}>
              <Button type="back" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
