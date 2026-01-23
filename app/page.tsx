import { articles } from "#site/content"
import { HomepageClient } from "@/components/homepage-client"

export default function HomePage() {
  const sortedArticles = [...articles]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  const mainStories = sortedArticles.slice(0, 10)
  const sidebarStories = sortedArticles
    .filter(a => a.isPremium)
    .slice(0, 3)

  return <HomepageClient mainStories={mainStories} sidebarStories={sidebarStories} />
}
