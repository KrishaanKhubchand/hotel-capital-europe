# Tanzania Business Journal - Claude Code Configuration

## Project Overview

Tanzania Business Journal is a standalone Next.js publication covering East African business news.

**Website:** Weekly business intelligence publication for Tanzania professionals.

**Content System:** File-based MDX articles powered by Velite.

**Newsletter:** Automated weekly newsletter generation via `/newsletter-tbj`.

**Deals Pipeline:** Automated deal/fundraising article generation and publishing.

---

## Skills

### `/newsletter-tbj` - Tanzania Business Journal Newsletter

Generate a weekly business newsletter covering Tanzania.

**Trigger:** `/newsletter-tbj` or "generate Tanzania newsletter"

**Location:** `skills/newsletter-tbj/`

**What it does:**
1. Researches Tanzania business news from 10+ sources
2. Categorizes stories into Top Stories, Deals, In Brief
3. Writes newsletter following Semafor-inspired style
4. Outputs markdown and HTML versions

**Output:** `_output/newsletters/YYYY-MM-DD-tbj.md` and `.html`

---

### `/deals-research` - Deals Research

Discover and catalog East African business deals, fundraising rounds, and M&A activity.

**Trigger:** `/deals-research` or "find deals"

**Location:** `skills/deals-research/`

**What it does:**
1. Searches deal-focused sources (Disrupt Africa, TechCabal, local news)
2. Filters for fundraising, M&A, partnerships, JVs, IPOs
3. Deduplicates against previously published articles
4. Scores deals by newsworthiness
5. Outputs structured JSON for the writer skill

**Output:** `_output/research/YYYY-MM-DD-deals.json`

---

### `/deals-writer` - Deals Article Writer

Generate professional deal articles from research data.

**Trigger:** `/deals-writer` or "write deals"

**Location:** `skills/deals-writer/`

**What it does:**
1. Loads research from `/deals-research` output
2. Selects 3-5 top deals by score
3. Writes articles in TechCrunch/Disrupt Africa style
4. Generates MDX files with proper frontmatter

**Output:** `_output/drafts/articles/*.mdx`

---

### `/article-publisher` - Article Publisher

Validate and publish MDX drafts to the live content directory.

**Trigger:** `/article-publisher` or "publish articles"

**Location:** `skills/article-publisher/`

**What it does:**
1. Validates frontmatter schema and content
2. Checks for slug duplicates
3. Moves validated articles to `content/articles/`
4. Updates state file with published slugs

**Output:** Articles in `content/articles/{category}/`

---

### `/atlas-writer` - Atlas Entry Writer

Generate SEO-optimized entries for the Tanzania Business Atlas knowledge base.

**Trigger:** `/atlas-writer` or "create atlas entry"

**Location:** `skills/atlas-writer/`

**What it does:**
1. Researches the target entity using web search
2. Determines entry type (company, institution, sector, term)
3. Writes content following the atlas style guide
4. Outputs MDX file with proper frontmatter

**Output:** `content/atlas/{type}/{slug}.mdx`

**Entry Types:**
- `company` - Private companies (NMB Bank, Vodacom Tanzania)
- `institution` - Government bodies (Bank of Tanzania, TRA)
- `sector` - Industry overviews (Gold Mining, Mobile Money)
- `term` - Business concepts (Ujamaa, EAC Common Market)

---

## Deals Pipeline (Automated)

The deals coverage pipeline runs automatically via GitHub Actions:

```
/deals-research  →  /deals-writer  →  /article-publisher
    (discover)        (write)            (publish)
```

**Schedule:** Runs twice daily at 6am and 6pm UTC (9am/9pm EAT)

**Manual trigger:** Available via GitHub Actions workflow dispatch

**Workflow:** `.github/workflows/deals-pipeline.yml`

---

## Planning & Notes

These folders contain project planning documents. **Keep them committed to git.**

| Folder | Purpose |
|--------|---------|
| `_initiatives/` | Standalone execution plans for each TBJ workstream (see `_initiatives/README.md`) |
| `_docs/` | Personal notes and scratch files |

---

## Project Structure

```
tanzania-business-journal/
├── CLAUDE.md                 # This file
├── _initiatives/             # Project planning docs (KEEP COMMITTED)
├── _docs/                    # Notes and scratch files
├── app/                      # Next.js app directory
│   ├── page.tsx              # Homepage
│   ├── about/                # About page
│   ├── article/              # Article pages (reads from Velite)
│   ├── atlas/                # Atlas knowledge base
│   │   ├── page.tsx          # Atlas index/browse page
│   │   └── [...slug]/        # Individual atlas entries
│   ├── category/             # Category pillar pages
│   │   └── [slug]/           # Per-category landing pages
│   ├── contribute/           # Contribute page
│   ├── resources/            # Resources page
│   ├── reports/              # Reports page
│   └── timeline/             # Timeline page
├── content/                  # MDX content (Velite source)
│   ├── articles/
│   │   ├── deals/            # Deal/fundraising articles
│   │   ├── mining/
│   │   ├── fintech/
│   │   ├── infrastructure/
│   │   ├── agriculture/
│   │   └── regulation/
│   └── atlas/                # Atlas knowledge base entries
│       ├── companies/        # Company profiles
│       ├── institutions/     # Government/regulatory bodies
│       ├── sectors/          # Industry overviews
│       └── terms/            # Business terminology
├── components/
│   ├── mdx-content.tsx       # MDX renderer component
│   └── article-with-paywall.tsx
├── skills/
│   ├── newsletter-tbj/       # Newsletter generation skill
│   │   ├── SKILL.md
│   │   ├── STYLE_GUIDE.md
│   │   ├── sources.json
│   │   └── templates/
│   ├── deals-research/       # Deal discovery skill
│   │   ├── SKILL.md
│   │   ├── STYLE_GUIDE.md
│   │   └── sources.json
│   ├── deals-writer/         # Article writing skill
│   │   ├── SKILL.md
│   │   ├── STYLE_GUIDE.md
│   │   └── templates/
│   ├── article-publisher/    # Publishing skill
│   │   └── SKILL.md
│   └── atlas-writer/         # Atlas entry generation
│       ├── SKILL.md
│       ├── STYLE_GUIDE.md
│       └── templates/
├── _output/
│   ├── state/
│   │   └── deals-pipeline.json  # Pipeline state
│   ├── research/             # Raw research JSON files
│   ├── drafts/
│   │   ├── articles/         # Draft MDX files
│   │   └── published/        # Archived published drafts
│   └── newsletters/          # Generated newsletters
├── .velite/                  # Velite generated content (gitignored)
├── velite.config.ts          # Velite configuration
└── .github/workflows/
    └── deals-pipeline.yml    # Automated pipeline
```

---

## Output Conventions

All generated content goes to `_output/`:

| Content | Path | Format |
|---------|------|--------|
| Research data (newsletter) | `_output/research/YYYY-MM-DD-tbj-research.json` | JSON |
| Research data (deals) | `_output/research/YYYY-MM-DD-deals.json` | JSON |
| Newsletter MD | `_output/newsletters/YYYY-MM-DD-tbj.md` | Markdown |
| Newsletter HTML | `_output/newsletters/YYYY-MM-DD-tbj.html` | HTML |
| Draft articles | `_output/drafts/articles/*.mdx` | MDX |
| Pipeline state | `_output/state/deals-pipeline.json` | JSON |

Date format in filenames: `YYYY-MM-DD` (e.g., `2026-01-23`)

---

## Content System (Velite)

Articles are stored as MDX files in `content/articles/` and processed by Velite.

### Article Frontmatter Schema

```yaml
slug: company-raises-10m
headline: Company Raises $10M for Expansion
deck: Short description
category: deals
type: News
date: 2026-01-23
author:
  name: TBJ Newsroom
  role: Staff
  email: newsroom@tbj.com
readTime: 3 min read
isPremium: false
sourceUrl: https://original-source.com
deal:  # Optional, for deals category
  amount: 10000000
  currency: USD
  dealType: fundraising
  investors: [Investor A, Investor B]
  company: Company Name
relatedSlugs: [slug-1, slug-2]
```

### Categories

- `deals` - Fundraising, M&A, partnerships
- `mining` - Gold, minerals, resources
- `fintech` - Banking, mobile money, payments
- `infrastructure` - Construction, transport, power
- `agriculture` - Farming, exports, agritech
- `regulation` - Policy, central bank, government
- `tourism` - Hotels, safari, travel
- `energy` - Solar, utilities, oil & gas
- `manufacturing` - Factory, production

### Atlas Frontmatter Schema

```yaml
title: NMB Bank
type: company  # company | institution | sector | term
summary: Short description (max 300 chars)
category: fintech  # Optional, from categories above
lastUpdated: 2026-01-24
relatedSlugs:
  - institutions/bank-of-tanzania
  - terms/m-pesa-tanzania
image: /images/atlas/nmb-bank.jpg  # Optional
imageAlt: "NMB Bank headquarters"   # Optional
```

### Atlas Routes

- `/atlas` - Browse all atlas entries
- `/atlas/companies/{slug}` - Company profiles
- `/atlas/institutions/{slug}` - Institution profiles
- `/atlas/sectors/{slug}` - Sector overviews
- `/atlas/terms/{slug}` - Term definitions
- `/category/{slug}` - Category pillar pages (aggregates articles + atlas)

---

## MCP Tools Available

- **Firecrawl**: Web scraping for news sources
- **WebSearch**: Discover recent news articles
- **WebFetch**: Fetch and process web pages

---

## Style Guidelines

Tanzania Business Journal follows a Semafor-inspired format:

- **Visual**: Beige background (#faf9f7), Crimson Text headlines, Inter body
- **Structure**: TOP STORIES → DEALS & INVESTMENT → IN BRIEF
- **Writing**: Direct, fact-focused, bullet-driven
- **Numbers**: Always include units ($12M, 23% YoY, TZS 2.1T)

Full style guides:
- Newsletter: `skills/newsletter-tbj/STYLE_GUIDE.md`
- Deals research: `skills/deals-research/STYLE_GUIDE.md`
- Deals articles: `skills/deals-writer/STYLE_GUIDE.md`

---

## Quick Commands

| Command | Description |
|---------|-------------|
| `/newsletter-tbj` | Generate this week's Tanzania newsletter |
| `/deals-research` | Find recent Tanzania business deals |
| `/deals-writer` | Write articles from research |
| `/article-publisher` | Publish draft articles to site |
| `/atlas-writer` | Generate atlas knowledge base entries |

### Full Pipeline

Run the complete deals pipeline:
```
/deals-research → /deals-writer → /article-publisher
```

Or trigger manually via GitHub Actions.

---

## Development

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev

# Build for production
pnpm build
```

---

## State Management

The deals pipeline maintains state in `_output/state/deals-pipeline.json`:

```json
{
  "lastResearchRun": "2026-01-23T08:00:00Z",
  "lastWriteRun": "2026-01-23T09:15:00Z",
  "lastPublishRun": "2026-01-23T10:00:00Z",
  "publishedSlugs": ["slug-1", "slug-2"],
  "pendingDrafts": ["slug-3"],
  "fingerprints": {
    "slug-1": {
      "company": "company name",
      "amount": 10000000,
      "type": "fundraising"
    }
  }
}
```

**Deduplication:** Two layers
1. Exact slug match against `publishedSlugs`
2. Fingerprint match: same company + amount + within 7 days = skip
