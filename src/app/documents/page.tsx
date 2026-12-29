import { DataTable, ModulePage, PrimaryButton } from "@/components/layout/ModulePage";
import { documents } from "@/data/module-data";

export default function DocumentsPage() {
  return <ModulePage title="Dokumen" description="Simpan dan temukan proposal, kontrak, desain, dan dokumen proyek." action={<PrimaryButton>+ Upload Dokumen</PrimaryButton>} stats={[{ label: "Total Dokumen", value: "186" }, { label: "Dokumen Bulan Ini", value: "24" }, { label: "Proposal", value: "38" }, { label: "Kontrak", value: "29" }]}><DataTable columns={["Nama Dokumen", "Tipe", "Pemilik", "Diperbarui"]} rows={documents.map((document) => [<span key={document.name} className="font-medium text-slate-900">{document.name}</span>, document.type, document.owner, document.updated])} /></ModulePage>;
}
