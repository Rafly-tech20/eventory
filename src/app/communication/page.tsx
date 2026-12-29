import { ModulePage, PrimaryButton, StatusBadge } from "@/components/layout/ModulePage";

const messages = [
  ["Dinas Pendidikan DKI", "Revisi kebutuhan panggung dan layar LED", "15 menit lalu", "Belum dibaca"],
  ["PT Kreasi Panggung", "Quotation terbaru untuk OSN Nasional", "2 jam lalu", "Dibaca"],
  ["Tim Eventora", "Checklist produksi minggu ini", "Kemarin", "Dibaca"],
];

export default function CommunicationPage() {
  return <ModulePage title="Komunikasi" description="Pusat komunikasi tim, klien, dan vendor dalam satu tempat." action={<PrimaryButton>+ Pesan Baru</PrimaryButton>} stats={[{ label: "Pesan Belum Dibaca", value: "4" }, { label: "Percakapan Aktif", value: "18" }, { label: "Mention Saya", value: "3" }, { label: "Kontak Tim", value: "24" }]}><div className="space-y-3">{messages.map(([sender, message, time, status]) => <div key={sender} className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm"><div><p className="font-semibold text-slate-900">{sender}</p><p className="mt-1 text-sm text-slate-600">{message}</p><p className="mt-2 text-xs text-slate-400">{time}</p></div><StatusBadge tone={status === "Dibaca" ? "slate" : "blue"}>{status}</StatusBadge></div>)}</div></ModulePage>;
}
