import { DataTable, ModulePage, PrimaryButton } from "@/components/layout/ModulePage";
import { clients } from "@/data/module-data";

export default function ClientsPage() {
  return <ModulePage title="Klien" description="Kelola organisasi dan kontak klien Eventora." action={<PrimaryButton>+ Tambah Klien</PrimaryButton>} stats={[{ label: "Total Klien", value: "24" }, { label: "Klien Aktif", value: "18" }, { label: "Prospek", value: "6" }, { label: "Kota", value: "8" }]}><DataTable columns={["Nama Klien", "Tipe", "Kota", "Kontak", "Proyek"]} rows={clients.map((client) => [<span key={client.name} className="font-medium text-slate-900">{client.name}</span>, client.type, client.city, client.contact, client.projects])} /></ModulePage>;
}
