import { defineConfig, defineCollection, s } from 'velite'

const articles = defineCollection({
  name: 'Article',
  pattern: 'articles/**/*.mdx',
  schema: s
    .object({
      slug: s.slug('articles'),
      headline: s.string().max(120),
      deck: s.string().max(300),
      category: s.enum(['deals', 'mining', 'fintech', 'infrastructure', 'agriculture', 'regulation', 'tourism', 'energy', 'manufacturing']),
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

export default defineConfig({
  root: 'content',
  output: {
    data: '.velite',
    assets: 'public/static',
    base: '/static/',
    name: '[name]-[hash:6].[ext]',
    clean: true,
  },
  collections: { articles },
  mdx: {
    remarkPlugins: [],
    rehypePlugins: [],
  },
})
