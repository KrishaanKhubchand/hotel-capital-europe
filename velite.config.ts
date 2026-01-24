import { defineConfig, defineCollection, s } from 'velite'

const categories = ['deals', 'mining', 'fintech', 'infrastructure', 'agriculture', 'regulation', 'tourism', 'energy', 'manufacturing'] as const

const articles = defineCollection({
  name: 'Article',
  pattern: 'articles/**/*.mdx',
  schema: s
    .object({
      slug: s.slug('articles'),
      headline: s.string().max(120),
      deck: s.string().max(300),
      category: s.enum(categories),
      type: s.enum(['News', 'Analysis', 'Exclusive', 'Report', 'Data', 'Opinion']),
      date: s.isodate(),
      author: s.object({
        name: s.string(),
        role: s.string(),
        email: s.string().email(),
        avatar: s.string().optional(),
      }),
      readTime: s.string(),
      isPremium: s.boolean().default(false),
      sourceUrl: s.string().url().optional(),
      // Deal-specific metadata (optional, for deals category)
      deal: s.object({
        amount: s.number().optional(),
        currency: s.enum(['USD', 'TZS', 'EUR', 'GBP', 'KES']).default('USD'),
        dealType: s.enum(['fundraising', 'acquisition', 'partnership', 'joint-venture', 'ipo', 'merger']).optional(),
        investors: s.array(s.string()).optional(),
        company: s.string().optional(),
      }).optional(),
      relatedSlugs: s.array(s.string()).optional(),
      // Article image
      image: s.string().optional(),     // Path to article image
      imageAlt: s.string().optional(),  // Alt text for accessibility
      // MDX body content
      body: s.mdx(),
    })
    .transform((data) => ({
      ...data,
      permalink: `/article/${data.slug}`,
    })),
})

const atlas = defineCollection({
  name: 'AtlasEntry',
  pattern: 'atlas/**/*.mdx',
  schema: s
    .object({
      slug: s.path(),
      title: s.string().max(100),
      type: s.enum(['company', 'institution', 'sector', 'term']),
      summary: s.string().max(300),
      category: s.enum(categories).optional(),
      relatedSlugs: s.array(s.string()).optional(),
      lastUpdated: s.isodate(),
      image: s.string().optional(),
      imageAlt: s.string().optional(),
      body: s.mdx(),
    })
    .transform((data) => ({
      ...data,
      // Remove the 'atlas/' prefix from the path for clean URLs
      slug: data.slug.replace(/^atlas\//, ''),
      permalink: `/atlas/${data.slug.replace(/^atlas\//, '')}`,
    })),
})

export default defineConfig({
  root: 'content',
  output: {
    data: '.velite',
    assets: 'public/static',
    base: '/static/',
    name: '[name]-[hash:6].[ext]',
    clean: true,
  },
  collections: { articles, atlas },
  mdx: {
    remarkPlugins: [],
    rehypePlugins: [],
  },
})
