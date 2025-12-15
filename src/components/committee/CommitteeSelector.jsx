import {
  UserCircle,
  Building2,
  Wrench,
  Package,
  UserRound,
  Users,
} from "lucide-react";
import CommitteeRoleItem from "./CommitteeRoleItem";

export default function CommitteeSelector({ config, selected, onChange }) {
  const { roles } = config;

  const iconMap = {
    manager: <UserCircle className="w-5 h-5" />,
    unitManager: <Building2 className="w-5 h-5" />,
    engineer: <Wrench className="w-5 h-5" />,
    service: <Package className="w-5 h-5" />,
    purchasing: <UserRound className="w-5 h-5" />,
  };

  return (
    <section className="max-w-6xl mx-auto mt-6 relative">
      {/* Glow background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-transparent blur-3xl rounded-3xl pointer-events-none" />

      <div className="relative bg-slate-900/70 backdrop-blur-xl border border-slate-700/50 rounded-3xl shadow-2xl shadow-black/40 p-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <div className="relative">
            <div className="absolute inset-0 bg-blue-500 rounded-2xl blur-lg opacity-50" />
            <div className="relative p-3 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl text-white shadow-xl">
              <Users className="w-6 h-6" />
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-extrabold text-white tracking-tight">
              รายชื่อคณะกรรมการ
            </h2>
            <p className="text-sm text-slate-400">
              กรุณาเลือกบุคคลให้ครบตามเงื่อนไขของงาน
            </p>
          </div>
        </div>

        {/* Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {roles.map((role, index) => (
            <div
              key={role.key}
              className="animate-fadeIn"
              style={{
                animationDelay: `${index * 80}ms`,
                animationFillMode: "both",
              }}
            >
              <CommitteeRoleItem
                role={role}
                icon={iconMap[role.key]}
                value={selected[role.key]}
                onChange={(val) => onChange(role.key, val)}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
