import { AppLayout } from "@/components/layout/AppLayout";
import { sampleProjects } from "@/data/sample-data";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import ProjectDetailContent from "./ProjectDetailContent";

function ProjectDetailFallback() {
  return (
    <div className="p-6 lg:p-8" aria-live="polite" aria-busy="true">
      <div className="mb-6 space-y-2">
        <div className="h-4 w-28 animate-pulse rounded bg-slate-200" />
        <div className="h-9 w-2/3 animate-pulse rounded bg-slate-200" />
        <div className="h-5 w-40 animate-pulse rounded bg-slate-200" />
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className="h-24 animate-pulse rounded-xl border border-slate-200 bg-white" />
        ))}
      </div>
    </div>
  );
}

async function ProjectDetailRoute({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  if (!sampleProjects.some((project) => project.id === id)) {
    notFound();
  }

  return <ProjectDetailContent />;
}

export default function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {

  return (
    <AppLayout>
      <Suspense fallback={<ProjectDetailFallback />}>
        <ProjectDetailRoute params={params} />
      </Suspense>
    </AppLayout>
  );
}
