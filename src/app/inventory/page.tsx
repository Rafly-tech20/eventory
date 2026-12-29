import { DataTable, ModulePage, PrimaryButton, StatusBadge } from "@/components/layout/ModulePage";
import { inventory } from "@/data/module-data";

export default function InventoryPage() {
  return <ModulePage title="Inventaris" description="Kelola aset, ketersediaan, dan kondisi perlengkapan acara." action={<PrimaryButton>+ Tambah Aset</PrimaryButton>} stats={[{ label: "Total Item", value: "1.248" }, { label: "Nilai Aset", value: "Rp 4,8 M" }, { label: "Perlu Tambahan", value: "5" }, { label: "Dalam Perbaikan", value: "2" }]}><DataTable columns={["Item", "Kategori", "Stok", "Minimum", "Kondisi"]} rows={inventory.map((item) => [<span key={item.item} className="font-medium text-slate-900">{item.item}</span>, item.category, item.stock.toLocaleString("en-US"), item.minimum.toLocaleString("en-US"), <StatusBadge key={`${item.item}-status`} tone={item.condition === "Baik" ? "green" : "amber"}>{item.condition}</StatusBadge>])} /></ModulePage>;
}
