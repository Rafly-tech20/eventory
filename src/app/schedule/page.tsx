import { DataTable, ModulePage, PrimaryButton, StatusBadge } from "@/components/layout/ModulePage";
import { schedule } from "@/data/module-data";

export default function SchedulePage() {
  return <ModulePage title="Jadwal Acara" description="Pantau rapat, technical meeting, dan agenda produksi." action={<PrimaryButton>+ Tambah Agenda</PrimaryButton>} stats={[{ label: "Agenda Minggu Ini", value: "8" }, { label: "Acara Mendatang", value: "3" }, { label: "Rapat Hari Ini", value: "2" }, { label: "Agenda Terlambat", value: "0" }]}><DataTable columns={["Tanggal", "Waktu", "Agenda", "Proyek", "Penanggung Jawab", "Status"]} rows={schedule.map((event) => [event.date, event.time, <span key={event.title} className="font-medium text-slate-900">{event.title}</span>, event.project, event.owner, <StatusBadge key={`${event.title}-status`}>{event.status}</StatusBadge>])} /></ModulePage>;
}
