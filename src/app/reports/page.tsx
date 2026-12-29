import { ModulePage, PrimaryButton } from "@/components/layout/ModulePage";

const reports = [
  ["Laporan Pendapatan Bulanan", "Keuangan", "Des 2026", "Rp 980 jt"],
  ["Kinerja Proyek Aktif", "Operasional", "Des 2026", "8 proyek"],
  ["Utilisasi Inventaris", "Logistik", "Q4 2026", "78%"],
  ["Pipeline Penjualan", "CRM", "Minggu 52", "Rp 3,0 M"],
];

export default function ReportsPage() {
  return <ModulePage title="Laporan" description="Ringkasan kinerja bisnis dan operasional Eventora." action={<PrimaryButton>+ Buat Laporan</PrimaryButton>} stats={[{ label: "Laporan Tersedia", value: "16" }, { label: "Diperbarui Hari Ini", value: "4" }, { label: "Pendapatan Desember", value: "Rp 980 jt" }, { label: "Margin Bersih", value: "30,1%" }]}><div className="grid gap-4 md:grid-cols-2">{reports.map(([title, category, period, value]) => <div key={title} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"><p className="text-xs font-semibold uppercase tracking-wide text-blue-600">{category}</p><h2 className="mt-2 font-semibold text-slate-900">{title}</h2><div className="mt-5 flex items-end justify-between"><span className="text-sm text-slate-500">{period}</span><span className="text-xl font-bold text-slate-900">{value}</span></div><button className="mt-4 text-sm font-medium text-blue-600 hover:text-blue-700">Lihat laporan →</button></div>)}</div></ModulePage>;
}
