import { AppLayout } from "@/components/layout/AppLayout";
import Link from "next/link";

export default function ProjectNotFound() {
  return (
    <AppLayout>
      <div className="flex min-h-[70vh] items-center justify-center px-6 py-16">
        <div className="max-w-md text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">404</p>
          <h1 className="mt-3 text-3xl font-bold text-slate-900">Proyek tidak ditemukan</h1>
          <p className="mt-3 text-slate-500">Proyek yang Anda cari tidak tersedia atau mungkin sudah dihapus.</p>
          <Link href="/projects" className="mt-6 inline-flex rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700">
            Kembali ke daftar proyek
          </Link>
        </div>
      </div>
    </AppLayout>
  );
}
