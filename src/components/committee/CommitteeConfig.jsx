import {
  UserCheck,
  Briefcase,
  Wrench,
  Headphones,
  Package,
} from "lucide-react";

// รวม logic + design metadata สำหรับหน้า /committee
export default function getCommitteeConfig({ mode, amount }) {
  // backend: "normal" | "urgent"
  const isHighValue = amount >= 200000; // >= 200,000 = งานมูลค่าสูง
  const requireAllCommittee = isHighValue;

  const roles = [
    {
      key: "manager",
      label: "ผู้จัดการเจ้าของงาน",
      description: "ผู้รับผิดชอบหลักของงานนี้",
      required: true,
      locked: true,

      icon: UserCheck,
      theme: {
        color: "blue",
        glow: "shadow-blue-500/30",
        bg: "bg-blue-500/20",
      },

      priority: 1,
      animation: "fade-up",

      options: ["นาย A เจ้าของงาน"],
    },

    {
      key: "unitManager",
      label: "ผู้จัดการต้นสังกัด (B4)",
      description: "อนุมัติจากหน่วยงานต้นสังกัด",
      required: true,
      locked: false,

      icon: Briefcase,
      theme: {
        color: "indigo",
        glow: "shadow-indigo-500/30",
        bg: "bg-indigo-500/20",
      },

      priority: 2,
      animation: "fade-up",

      options: ["เลือกชื่อ", "ผู้จัดการ A", "ผู้จัดการ B"],
    },

    {
      key: "engineer",
      label: "วิศวกร (เปิดซอง)",
      description: "ผู้ดำเนินการเปิดซองราคา",
      required: true,
      locked: false,

      icon: Wrench,
      theme: {
        color: "amber",
        glow: "shadow-amber-500/30",
        bg: "bg-amber-500/20",
      },

      priority: 3,
      animation: "fade-up",

      options: ["เลือกชื่อ", "วิศวกร 1", "วิศวกร 2"],
    },

    {
      key: "service",
      label: "ฝ่ายบริการจ้างเหมา",
      description: "ร่วมตรวจสอบกระบวนการ (กรณีงานมูลค่าสูง)",
      required: requireAllCommittee,
      locked: false,

      icon: Headphones,
      theme: {
        color: "emerald",
        glow: "shadow-emerald-500/30",
        bg: "bg-emerald-500/20",
      },

      priority: 4,
      animation: "fade-up",

      options: ["เลือกชื่อ", "ฝ่ายบริการ 1", "ฝ่ายบริการ 2"],
    },

    {
      key: "purchasing",
      label: "ฝ่ายพัสดุ",
      description: "ควบคุมความถูกต้องด้านจัดซื้อ",
      required: requireAllCommittee,
      locked: false,

      icon: Package,
      theme: {
        color: "purple",
        glow: "shadow-purple-500/30",
        bg: "bg-purple-500/20",
      },

      priority: 5,
      animation: "fade-up",

      options: ["เลือกชื่อ", "เจ้าหน้าที่พัสดุ 1", "เจ้าหน้าที่พัสดุ 2"],
    },
  ];

  return {
    mode,
    amount,
    isHighValue,
    requireAllCommittee,

    ui: {
      badge:
        mode === "urgent"
          ? {
              label: "URGENT",
              color: "text-red-400",
              bg: "bg-red-500/20",
            }
          : null,

      headerGlow: isHighValue
        ? "shadow-red-500/20"
        : "shadow-blue-500/20",
    },

    roles: roles.sort((a, b) => a.priority - b.priority),
  };
}
