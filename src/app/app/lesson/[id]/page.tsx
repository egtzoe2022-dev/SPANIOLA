import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { lessons } from "@/db/schema";
import { LessonPlayer } from "@/components/LessonPlayer";
import { ensureSeeded } from "@/lib/seed";

export const dynamic = "force-dynamic";

export default async function LessonPage({ params }: { params: Promise<{ id: string }> }) {
  await ensureSeeded();
  const id = Number((await params).id);
  if (!Number.isFinite(id)) notFound();
  const [lesson] = await db.select().from(lessons).where(eq(lessons.id, id)).limit(1);
  if (!lesson) notFound();
  return <LessonPlayer lesson={lesson} />;
}
