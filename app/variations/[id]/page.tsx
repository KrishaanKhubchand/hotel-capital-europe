import { notFound } from "next/navigation"
import { articles } from "#site/content"
import { getPublication, getPublicationIds } from "@/lib/config/publications"
import { HomepageClient } from "@/components/homepage-client"

interface Props {
  params: Promise<{ id: string }>
}

export async function generateStaticParams() {
  return getPublicationIds().map((id) => ({ id }))
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params
  const publication = getPublication(id)

  if (!publication) {
    return { title: "Publication Not Found" }
  }

  return {
    title: `${publication.name} | Variation Preview`,
    description: publication.tagline,
  }
}

export default async function VariationPreviewPage({ params }: Props) {
  const { id } = await params
  const publication = getPublication(id)

  if (!publication) {
    notFound()
  }

  // Use the same article fetching logic as the main homepage
  const sortedArticles = [...articles].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  )

  const mainStories = sortedArticles.slice(0, 10)
  const sidebarStories = sortedArticles.filter((a) => a.isPremium).slice(0, 3)

  return (
    <HomepageClient
      mainStories={mainStories}
      sidebarStories={sidebarStories}
      publicationConfig={publication}
      isPreview={true}
    />
  )
}
