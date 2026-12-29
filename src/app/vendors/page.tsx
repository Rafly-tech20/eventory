import { DataTable, ModulePage, PrimaryButton, StatusBadge } from "@/components/layout/ModulePage";
import { vendors } from "@/data/module-data";

export default function VendorsPage() {
  return <ModulePage title="Vendor" description="Kelola mitra produksi, equipment, catering, dan jasa acara." action={<PrimaryButton>+ Tambah Vendor</PrimaryButton>} stats={[{ label: "Total Vendor", value: "42" }, { label: "Vendor Aktif", value: "35" }, { label: "Menunggu Review", value: "4" }, { label: "Rata-rata Rating", value: "4,6" }]}><DataTable columns={["Vendor", "Kategori", "Kontak", "Telepon", "Rating", "Status"]} rows={vendors.map((vendor) => [<span key={vendor.name} className="font-medium text-slate-900">{vendor.name}</span>, vendor.category, vendor.contact, vendor.phone, vendor.rating, <StatusBadge key={`${vendor.name}-status`} tone={vendor.status === "Aktif" ? "green" : "amber"}>{vendor.status}</StatusBadge>])} /></ModulePage>;
}
