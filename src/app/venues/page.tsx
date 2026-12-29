"use client";

import { AppLayout } from "@/components/layout/AppLayout";
import { useState } from "react";
import { Grid2X2, Minus, Plus, Save, Trash2 } from "lucide-react";

type VenueObject = { id: number; label: string; kind: "stage" | "seat" | "booth" | "registration"; x: number; y: number; width: number; height: number };

const initialObjects: VenueObject[] = [
  { id: 1, label: "Panggung Utama", kind: "stage", x: 5, y: 5, width: 30, height: 12 },
  { id: 2, label: "Registrasi", kind: "registration", x: 70, y: 6, width: 22, height: 10 },
  { id: 3, label: "Area Peserta", kind: "seat", x: 14, y: 27, width: 62, height: 38 },
  { id: 4, label: "Booth Sponsor", kind: "booth", x: 6, y: 76, width: 22, height: 12 },
  { id: 5, label: "Booth Sponsor", kind: "booth", x: 35, y: 76, width: 22, height: 12 },
];

const objectColors = { stage: "bg-blue-600 border-blue-700", seat: "bg-slate-200 border-slate-300", booth: "bg-amber-100 border-amber-300", registration: "bg-emerald-100 border-emerald-300" };

export default function VenuesPage() {
  const [objects, setObjects] = useState(initialObjects);
  const [selectedId, setSelectedId] = useState<number | null>(1);
  const [zoom, setZoom] = useState(100);
  const selected = objects.find((object) => object.id === selectedId);

  function addObject(kind: VenueObject["kind"], label: string) {
    const id = Math.max(...objects.map((object) => object.id), 0) + 1;
    setObjects([...objects, { id, label, kind, x: 40, y: 40, width: 18, height: 10 }]);
    setSelectedId(id);
  }

  function moveSelected(dx: number, dy: number) {
    setObjects(objects.map((object) => object.id === selectedId ? { ...object, x: Math.max(0, Math.min(82, object.x + dx)), y: Math.max(0, Math.min(88, object.y + dy)) } : object));
  }

  return <AppLayout><div className="p-6 lg:p-8"><div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-start"><div><h1 className="text-3xl font-bold text-slate-900">Venue Designer</h1><p className="mt-1 text-slate-500">Rancang layout venue acara dengan komponen yang dapat diposisikan.</p></div><button className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700"><Save size={16} /> Simpan Desain</button></div><div className="grid gap-6 xl:grid-cols-[240px_1fr_260px]"><aside className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"><h2 className="font-semibold text-slate-900">Komponen</h2><p className="mt-1 text-xs text-slate-500">Klik untuk menambahkan ke kanvas.</p><div className="mt-4 space-y-2">{[["stage", "Panggung"], ["seat", "Kursi Peserta"], ["booth", "Booth"], ["registration", "Meja Registrasi"]].map(([kind, label]) => <button key={kind} onClick={() => addObject(kind as VenueObject["kind"], label)} className="flex w-full items-center gap-3 rounded-lg border border-slate-200 p-3 text-left text-sm hover:border-blue-400 hover:bg-blue-50"><span className={`h-4 w-4 rounded border ${objectColors[kind as VenueObject["kind"]]}`} />{label}</button>)}</div><div className="mt-6 border-t border-slate-100 pt-4"><h3 className="text-sm font-semibold text-slate-800">Zoom</h3><div className="mt-2 flex items-center gap-2"><button onClick={() => setZoom(Math.max(60, zoom - 10))} className="rounded border p-1"><Minus size={14} /></button><span className="flex-1 text-center text-sm">{zoom}%</span><button onClick={() => setZoom(Math.min(140, zoom + 10))} className="rounded border p-1"><Plus size={14} /></button></div></div></aside><section className="min-h-[640px] overflow-auto rounded-xl border border-slate-200 bg-slate-100 p-5 shadow-sm"><div className="mx-auto aspect-[4/3] min-w-[620px] max-w-5xl rounded-lg border-2 border-slate-300 bg-white p-4 shadow-inner" style={{ transform: `scale(${zoom / 100})`, transformOrigin: "top center" }}><div className="relative h-full w-full rounded border border-dashed border-slate-300 bg-[linear-gradient(#e2e8f0_1px,transparent_1px),linear-gradient(90deg,#e2e8f0_1px,transparent_1px)] bg-[size:32px_32px]">{objects.map((object) => <button key={object.id} onClick={() => setSelectedId(object.id)} className={`absolute flex items-center justify-center rounded border-2 text-xs font-semibold transition-shadow ${objectColors[object.kind]} ${object.kind === "stage" ? "text-white" : "text-slate-700"} ${selectedId === object.id ? "z-10 shadow-[0_0_0_3px_rgba(37,99,235,0.35)]" : ""}`} style={{ left: `${object.x}%`, top: `${object.y}%`, width: `${object.width}%`, height: `${object.height}%` }}>{object.label}</button>)}</div></div></section><aside className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"><h2 className="font-semibold text-slate-900">Properti</h2>{selected ? <div className="mt-4 space-y-4"><div><p className="text-xs text-slate-500">Nama objek</p><p className="font-medium text-slate-900">{selected.label}</p></div><div><p className="text-xs text-slate-500">Posisi</p><p className="text-sm text-slate-700">X {selected.x}% · Y {selected.y}%</p></div><div><p className="mb-2 text-xs text-slate-500">Geser objek</p><div className="grid grid-cols-3 gap-2"><span /><button onClick={() => moveSelected(0, -2)} className="rounded border p-2 text-sm hover:bg-slate-50">↑</button><span /><button onClick={() => moveSelected(-2, 0)} className="rounded border p-2 text-sm hover:bg-slate-50">←</button><button onClick={() => moveSelected(0, 2)} className="rounded border p-2 text-sm hover:bg-slate-50">↓</button><button onClick={() => moveSelected(2, 0)} className="rounded border p-2 text-sm hover:bg-slate-50">→</button></div></div><button onClick={() => { setObjects(objects.filter((object) => object.id !== selected.id)); setSelectedId(null); }} className="flex w-full items-center justify-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm text-red-600 hover:bg-red-50"><Trash2 size={15} /> Hapus objek</button></div> : <p className="mt-4 text-sm text-slate-500">Pilih objek pada kanvas untuk melihat properti.</p>}<div className="mt-8 border-t border-slate-100 pt-4 text-xs text-slate-500"><Grid2X2 size={16} className="mb-2 text-blue-600" />Kanvas ini adalah editor awal Phase 1. Desain dapat dikembangkan ke penyimpanan objek venue dan kolaborasi tim.</div></aside></div></div></AppLayout>;
}
