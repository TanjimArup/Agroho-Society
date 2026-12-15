import { PROGRAMS } from "@/content/programs";
import { ProgramDetailClient } from "@/components/programs/ProgramDetailClient";

export function generateStaticParams() {
  return PROGRAMS.map((program) => ({ slug: program.slug }));
}

export default async function ProgramDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ProgramDetailClient slug={slug} />;
}
