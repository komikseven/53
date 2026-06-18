import { Reader } from "@/components/reader"

export default async function ChapterPage({
  params,
}: {
  params: Promise<{ slug: string; chapter: string }>
}) {
  const { slug, chapter } = await params
  return (
    <div className="min-h-screen bg-background">
      <Reader seriesSlug={slug} chapterSlug={chapter} />
    </div>
  )
}
