import { PodcastPlayer } from "@/components/PodcastPlayer";

export const dynamic = "force-dynamic";

export default async function PodcastEpisodePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <PodcastPlayer id={id} />;
}
