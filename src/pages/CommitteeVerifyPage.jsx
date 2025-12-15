import { CheckCircle, Clock, XCircle, Eye } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Button from "../components/committee/Button";

export default function CommitteeVerifyPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [committees, setCommittees] = useState([]);

  // ===== STATUS MAPPER =====
  function mapStatus(value) {
    if (!value) return "pending";
    if (value.toLowerCase() === "approved") return "approved";
    if (value.toLowerCase() === "rejected") return "rejected";
    return "pending";
  }

  // ===== FETCH =====
  useEffect(() => {
    async function fetchApprovalStatus() {
      try {
        setLoading(true);

        const res = await fetch(
          `http://localhost/Aut/SCG/backend/src/routes/api.php?action=approval_status&id=${id}`
        );

        if (!res.ok) {
          throw new Error(`API error ${res.status}`);
        }

        const json = await res.json();

        // 🔥 MAP stages -> committees
        const mapped = (json.stages || []).map((s) => ({
          roleName: s.Stage_Name,
          name: `Employee ${s.Updated_By ?? "-"}`, // ยังไม่มีชื่อจริง
          status: mapStatus(s.ApproveResult),
          approvedAt: s.Updated_At,
        }));

        setCommittees(mapped);
        setError(null);
      } catch (err) {
        console.error("Fetch approval error:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    if (id) fetchApprovalStatus();
  }, [id]);

  // ===== SUMMARY =====
  const summary = {
    approved: committees.filter((c) => c.status === "approved").length,
    rejected: committees.filter((c) => c.status === "rejected").length,
    pending: committees.filter((c) => c.status === "pending").length,
    total: committees.length,
  };

  const progressPercent =
    summary.total > 0 ? (summary.approved / summary.total) * 100 : 0;

  // ===== BADGE =====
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

  // ===== LOADING / ERROR =====
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center text-emerald-400">
        กำลังโหลดข้อมูล...
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center text-red-400">
        {error}
      </div>
    );
  }

  // ===== UI =====
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <h1 className="flex items-center gap-3 text-2xl font-bold text-white">
            <Eye className="text-emerald-400" />
            สถานะการอนุมัติ
          </h1>
          <span className="text-sm text-slate-400">Bidding ID : {id}</span>
        </div>

        <div className="bg-slate-800/60 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-6">
          {/* Progress */}
          <div className="mb-6">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-slate-300">ความคืบหน้าการอนุมัติ</span>
              <span className="text-emerald-400 font-semibold">
                {summary.approved}/{summary.total} อนุมัติแล้ว
              </span>
            </div>

            <div className="h-2 rounded-full bg-slate-700">
              <div
                className="h-full bg-gradient-to-r from-emerald-400 to-emerald-600 transition-all"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Committee List */}
          <div className="space-y-3 max-h-[50vh] overflow-y-auto">
            {committees.map((c, index) => (
              <div
                key={index}
                className="flex justify-between items-center bg-slate-900/60 border border-slate-700/50 rounded-2xl p-4"
              >
                <div>
                  <div className="text-white font-semibold">{c.roleName}</div>
                  <div className="text-sm text-slate-400">{c.name}</div>
                  <div className="text-xs text-slate-500 mt-1">
                    ⏱ {c.approvedAt}
                  </div>
                </div>
                <StatusBadge status={c.status} />
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="mt-6 pt-4 border-t border-slate-700/50 flex justify-center gap-6 text-sm">
            <span className="text-emerald-400">✔ {summary.approved} อนุมัติ</span>
            <span className="text-red-400">✖ {summary.rejected} ไม่อนุมัติ</span>
            <span className="text-yellow-400">⏳ {summary.pending} รอดำเนินการ</span>
          </div>

          {/* Back */}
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
