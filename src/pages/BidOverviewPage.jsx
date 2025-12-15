import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import InfoBox from "../components/committee/InfoBox";
import CompanyCard from "../components/committee/CompanyCard";
import CentralFilesSection from "../components/committee/CentralFilesSection";
import { BarChart2 } from "lucide-react";
import { sendRequestNewPriceEmail } from "../utils/sendEmail";

export default function BidOverviewPage() {
  const { id } = useParams();
  const medianPrice = 22014.72;

  // ============= STATE หลัก =============
  const [companies, setCompanies] = useState([
    {
      name: "บริษัท AAA จำกัด",
      price: "26000",
      status: "ส่งสำเร็จ",
      email: "aaa.vendor@gmail.com",
      files: [
        { name: "ใบเสนอราคา.pdf", url: "#" },
        { name: "สเปคสินค้า.pdf", url: "#" },
      ],
    },
    {
      name: "บริษัท BBB จำกัด",
      price: "19000",
      status: "ส่งสำเร็จ",
      email: "bbb.vendor@gmail.com",
      files: [],
    },
    {
      name: "บริษัท รักเธอไม่ จำกัด",
      price: "30000",
      status: "รอเสนอราคา",
      email: "loveyou.vendor@gmail.com",
      files: [],
    },
  ]);

  const centralFiles = [
    {
      title: "TOR – ขอบเขตงาน",
      filename: "TOR.pdf",
      url: "#",
      color: "#38bdf8",
      bg: "rgba(56,189,248,0.15)",
    },
    {
      title: "BOQ – รายการสเปค",
      filename: "BOQ.pdf",
      url: "#",
      color: "#60a5fa",
      bg: "rgba(96,165,250,0.15)",
    },
    {
      title: "ราคากลาง",
      filename: "Median.pdf",
      url: "#",
      color: "#34d399",
      bg: "rgba(52,211,153,0.15)",
    },
  ];

  // ============= อ่านราคาใหม่จาก localStorage =============
  useEffect(() => {
    const revisePrices =
      JSON.parse(localStorage.getItem("revise_prices")) || {};

    const updated = companies.map((c) => {
      if (revisePrices[c.name]) {
        return {
          ...c,
          price: revisePrices[c.name].newPrice,
          status: "ส่งสำเร็จ (แก้ไขราคาแล้ว)",
        };
      }
      return c;
    });

    setCompanies(updated);
  }, []);

  // ============= lowest price =============
  const lowestPrice = Math.min(...companies.map((c) => Number(c.price)));

  // ============= เรียงตามราคา =============
  const sortedCompanies = [...companies].sort(
    (a, b) => Number(a.price) - Number(b.price)
  );

  // ============= ฟังก์ชันส่ง email =============
  async function handleRequestReprice(company) {
    const confirmSend = window.confirm(
      `คุณต้องการส่งอีเมลให้ "${company.name}" เพื่อขอเสนอราคาใหม่ใช่ไหม?`
    );
    if (!confirmSend) return;

    try {
      await sendRequestNewPriceEmail({
        toEmail: company.email,
        company: company.name,
        oldPrice: company.price,
      });

      alert("ส่งอีเมลขอให้เสนอราคาใหม่สำเร็จ!");
    } catch (error) {
      console.error("❌ ส่งอีเมลล้มเหลว:", error);
      alert("เกิดข้อผิดพลาด ไม่สามารถส่งอีเมลได้");
    }
  }

  // ============= UI =============
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 pb-24 relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-1/4 w-96 h-96 bg-blue-500/10 blur-3xl rounded-full animate-pulse" />
        <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-emerald-500/10 blur-3xl rounded-full animate-pulse delay-1000" />
      </div>

      <div className="relative z-10">
        {/* <Stepper activeStep={2} /> */}

        {/* ===== Header ===== */}
        <div className="text-center mt-6">
          <h1 className="text-3xl font-extrabold text-white flex justify-center items-center gap-3">
            <BarChart2 className="w-8 h-8 text-blue-400" />
            สถานะการเสนอราคา
          </h1>

          <div className="flex justify-center mt-3">
            <div className="w-32 h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent rounded-full" />
          </div>
        </div>

        {/* ===== Median Price ===== */}
        <div className="max-w-4xl mx-auto mt-10">
          <InfoBox
            label="ราคากลาง"
            value={medianPrice}
            unit="บาท"
            description="* ใช้เปรียบเทียบเพื่อพิจารณาการเสนอราคา"
          />
        </div>

        {/* ===== Central Files ===== */}
        <CentralFilesSection files={centralFiles} />

        {/* ===== Company Cards ===== */}
        <div className="max-w-6xl mx-auto mt-10 grid gap-6">
          {sortedCompanies.map((c, i) => (
            <CompanyCard
              key={i}
              company={c}
              isRecommended={Number(c.price) === lowestPrice}
              medianPrice={medianPrice}
              onRequestReprice={() => handleRequestReprice(c)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
