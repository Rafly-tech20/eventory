import { DataTable, ModulePage, PrimaryButton, StatusBadge } from "@/components/layout/ModulePage";
import { invoices } from "@/data/module-data";

export default function FinancePage() {
  return <ModulePage title="Keuangan" description="Pantau invoice, penerimaan, dan arus kas proyek." action={<PrimaryButton>+ Buat Invoice</PrimaryButton>} stats={[{ label: "Pendapatan Tahun Ini", value: "Rp 8,75 M" }, { label: "Pengeluaran", value: "Rp 6,12 M" }, { label: "Laba Bersih", value: "Rp 2,63 M" }, { label: "Piutang", value: "Rp 1,45 M" }]}><DataTable columns={["Nomor Invoice", "Klien", "Jumlah", "Jatuh Tempo", "Status"]} rows={invoices.map((invoice) => [<span key={invoice.number} className="font-medium text-slate-900">{invoice.number}</span>, invoice.client, invoice.amount, invoice.due, <StatusBadge key={`${invoice.number}-status`} tone={invoice.status === "Lunas" ? "green" : invoice.status === "Draft" ? "slate" : "amber"}>{invoice.status}</StatusBadge>])} /></ModulePage>;
}
