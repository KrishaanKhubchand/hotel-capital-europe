# 05: SEO & Learning Content (Tanzania Business Atlas)

## Goal

Build a comprehensive Tanzania business knowledge base that drives organic search traffic and establishes TBJ as the definitive reference for Tanzania business information.

## Success Criteria

- [ ] `content/atlas/` directory with 50+ entries
- [ ] Velite collection for atlas entries configured
- [ ] Atlas routes created (`/atlas`, `/atlas/[...slug]`)
- [ ] Category pillar pages aggregating content
- [ ] Internal linking between articles and atlas entries
- [ ] Google Search Console shows indexing

## Current State

- 9 content categories exist: deals, mining, fintech, infrastructure, agriculture, regulation, tourism, energy, manufacturing
- Resources page with curated external content
- Timeline page with 22 historical events (1961-2025)
- No wiki/glossary structure
- No pillar pages for categories

## Implementation Tasks

### Task 1: Create Atlas Directory Structure
- [ ] Create directory structure:

```
content/
├── articles/           # (existing)
└── atlas/              # NEW
    ├── companies/      # Company profiles
    ├── institutions/   # Government/regulatory bodies
    ├── sectors/        # Sector overviews
    └── terms/          # Glossary definitions
```

### Task 2: Add Atlas Collection to Velite
- [ ] Update `velite.config.ts`:

```typescript
import { defineCollection, defineConfig, s } from 'velite'

const categories = [
  'deals', 'mining', 'fintech', 'infrastructure',
  'agriculture', 'regulation', 'tourism', 'energy', 'manufacturing'
] as const

const atlas = defineCollection({
  name: 'AtlasEntry',
  pattern: 'atlas/**/*.mdx',
  schema: s.object({
    slug: s.slug('atlas'),
    title: s.string().max(100),
    type: s.enum(['company', 'institution', 'sector', 'term']),
    summary: s.string().max(300),
    category: s.enum(categories).optional(),
    relatedSlugs: s.array(s.string()).optional(),
    lastUpdated: s.isodate(),
    body: s.mdx(),
  })
})

export default defineConfig({
  collections: {
    articles,   // existing
    atlas,      // new
  }
})
```

### Task 3: Create Atlas Page Routes
- [ ] Create `app/atlas/page.tsx` (index/search):

```tsx
import { atlas } from '@/.velite'

export default function AtlasPage() {
  const entries = atlas.sort((a, b) => a.title.localeCompare(b.title))

  const byType = {
    company: entries.filter(e => e.type === 'company'),
    institution: entries.filter(e => e.type === 'institution'),
    sector: entries.filter(e => e.type === 'sector'),
    term: entries.filter(e => e.type === 'term'),
  }

  return (
    <div>
      <h1>Tanzania Business Atlas</h1>
      <p>Your comprehensive guide to Tanzania's business landscape</p>

      {/* Search box */}
      {/* Type filters */}
      {/* Alphabetical listing */}
    </div>
  )
}
```

- [ ] Create `app/atlas/[...slug]/page.tsx` (individual entries):

```tsx
import { atlas } from '@/.velite'
import { notFound } from 'next/navigation'
import { MDXContent } from '@/components/mdx-content'

export default function AtlasEntryPage({ params }: { params: { slug: string[] } }) {
  const slug = params.slug.join('/')
  const entry = atlas.find(e => e.slug === slug)

  if (!entry) notFound()

  return (
    <article>
      <header>
        <span>{entry.type}</span>
        <h1>{entry.title}</h1>
        <p>{entry.summary}</p>
      </header>

      <MDXContent code={entry.body} />

      {entry.relatedSlugs && (
        <aside>
          <h2>Related</h2>
          {/* Link to related entries */}
        </aside>
      )}
    </article>
  )
}

export function generateStaticParams() {
  return atlas.map(entry => ({
    slug: entry.slug.split('/')
  }))
}
```

### Task 4: Create Category Pillar Pages
- [ ] Create `app/category/[slug]/page.tsx`:

```tsx
import { articles, atlas } from '@/.velite'

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const category = params.slug

  const categoryArticles = articles.filter(a => a.category === category)
  const categoryAtlas = atlas.filter(a => a.category === category)

  return (
    <div>
      <h1>{category.charAt(0).toUpperCase() + category.slice(1)}</h1>

      <section>
        <h2>Latest News</h2>
        {/* List latest articles */}
      </section>

      <section>
        <h2>Key Players</h2>
        {/* List companies/institutions from atlas */}
      </section>

      <section>
        <h2>Learn More</h2>
        {/* List sector overviews and terms */}
      </section>
    </div>
  )
}
```

### Task 5: Create Initial Atlas Entries

**Priority Companies (10):**
- [ ] `content/atlas/companies/nmb-bank.mdx`
- [ ] `content/atlas/companies/crdb-bank.mdx`
- [ ] `content/atlas/companies/tanesco.mdx`
- [ ] `content/atlas/companies/vodacom-tanzania.mdx`
- [ ] `content/atlas/companies/airtel-tanzania.mdx`
- [ ] `content/atlas/companies/twiga-minerals.mdx`
- [ ] `content/atlas/companies/tigo-tanzania.mdx`
- [ ] `content/atlas/companies/azam-group.mdx`
- [ ] `content/atlas/companies/tpdc.mdx`
- [ ] `content/atlas/companies/tanzania-breweries.mdx`

**Priority Institutions (10):**
- [ ] `content/atlas/institutions/bank-of-tanzania.mdx`
- [ ] `content/atlas/institutions/tanzania-revenue-authority.mdx`
- [ ] `content/atlas/institutions/tanzania-investment-centre.mdx`
- [ ] `content/atlas/institutions/dar-es-salaam-stock-exchange.mdx`
- [ ] `content/atlas/institutions/capital-markets-authority.mdx`
- [ ] `content/atlas/institutions/tanzania-communications-regulatory-authority.mdx`
- [ ] `content/atlas/institutions/ewura.mdx`
- [ ] `content/atlas/institutions/tanzania-ports-authority.mdx`
- [ ] `content/atlas/institutions/nssf-tanzania.mdx`
- [ ] `content/atlas/institutions/ministry-of-finance.mdx`

**Priority Sectors (5):**
- [ ] `content/atlas/sectors/gold-mining.mdx`
- [ ] `content/atlas/sectors/mobile-money.mdx`
- [ ] `content/atlas/sectors/tourism-safari.mdx`
- [ ] `content/atlas/sectors/agriculture-exports.mdx`
- [ ] `content/atlas/sectors/oil-gas-exploration.mdx`

**Priority Terms (10):**
- [ ] `content/atlas/terms/ujamaa.mdx`
- [ ] `content/atlas/terms/eac-common-market.mdx`
- [ ] `content/atlas/terms/special-economic-zone.mdx`
- [ ] `content/atlas/terms/kilimo-kwanza.mdx`
- [ ] `content/atlas/terms/blueprint-for-prosperity.mdx`
- [ ] `content/atlas/terms/standard-gauge-railway.mdx`
- [ ] `content/atlas/terms/julius-nyerere-hydropower.mdx`
- [ ] `content/atlas/terms/m-pesa-tanzania.mdx`
- [ ] `content/atlas/terms/tz-shilling.mdx`
- [ ] `content/atlas/terms/resident-permit.mdx`

### Task 6: Create Atlas Entry Template
- [ ] Create `skills/atlas-writer/SKILL.md`:

```markdown
# Atlas Writer Skill

Generate atlas entries following the standard format.

## Entry Format

```mdx
---
slug: companies/nmb-bank
title: NMB Bank
type: company
summary: Tanzania's largest bank by branch network, serving retail and corporate clients.
category: fintech
relatedSlugs:
  - institutions/bank-of-tanzania
  - terms/mobile-banking
lastUpdated: 2026-01-24
---

## Overview

NMB Bank Plc is one of Tanzania's largest commercial banks, headquartered in Dar es Salaam...

## Key Facts

| Metric | Value |
|--------|-------|
| Founded | 1997 |
| Headquarters | Dar es Salaam |
| Listed | DSE (NMB) |
| Market Cap | TZS X trillion |
| Branches | 200+ |

## Recent News

- [Link to recent TBJ article]
- [Link to recent TBJ article]

## External Links

- [Official Website](https://www.nmbbank.co.tz)
- [DSE Profile](https://dse.co.tz/nmb)
```
```

### Task 7: Add Internal Linking
- [ ] Update article template to include atlas links
- [ ] Create component for inline atlas tooltips
- [ ] Add "Related Atlas Entries" section to articles

### Task 8: SEO Optimization
- [ ] Add meta tags for atlas pages
- [ ] Create sitemap for atlas entries
- [ ] Add structured data (JSON-LD) for organizations

**Target Keywords:**
- "Tanzania investment opportunities 2026"
- "Bank of Tanzania interest rate"
- "Tanzania mining companies"
- "Dar es Salaam Stock Exchange"
- "Tanzania fintech startups"
- "NMB Bank Tanzania"
- "TANESCO electricity Tanzania"

## Files to Create

| File | Purpose |
|------|---------|
| `app/atlas/page.tsx` | Atlas index |
| `app/atlas/[...slug]/page.tsx` | Individual entries |
| `app/category/[slug]/page.tsx` | Category pillar pages |
| `skills/atlas-writer/SKILL.md` | Entry generation skill |
| `content/atlas/**/*.mdx` | 35+ initial entries |

## Files to Modify

| File | Changes |
|------|---------|
| `velite.config.ts` | Add atlas collection |
| `components/mdx-content.tsx` | Atlas link component |

## Verification

1. **Build**: `pnpm build` succeeds with atlas collection
2. **Routes**: `/atlas` and `/atlas/companies/nmb-bank` render
3. **Content**: 35+ atlas entries created
4. **Links**: Internal links between articles and atlas work
5. **SEO**: Meta tags and structured data present
6. **Search Console**: Submit sitemap, verify indexing

## Dependencies

None - can run independently.

## Estimated Effort

8-10 hours (including 35 initial entries)

## Content Production Schedule

| Week | Entries | Focus |
|------|---------|-------|
| 1 | 10 | Major companies |
| 2 | 10 | Government institutions |
| 3 | 5 | Sector overviews |
| 4 | 10 | Terms and concepts |
| Ongoing | 2-3/week | Tied to news coverage |
