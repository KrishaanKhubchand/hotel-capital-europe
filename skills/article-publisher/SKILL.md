# Article Publisher Skill

Validate and publish MDX article drafts to the live content directory.

## Trigger

Use when user says: `/article-publisher`, "publish articles", "publish drafts", or "move to content"

## Overview

This skill moves validated MDX articles from the drafts directory to the live content directory, making them available on the website. It handles validation, slug deduplication, and state management.

---

## Workflow

### Step 1: Load State

Read the current pipeline state:
```
_output/state/deals-pipeline.json
```

Note:
- `pendingDrafts`: List of slugs ready for publishing
- `publishedSlugs`: Already published (for deduplication)

### Step 2: Scan Drafts Directory

List all MDX files in:
```
_output/drafts/articles/*.mdx
```

Identify files to process:
- All files in drafts directory
- OR only files listed in `pendingDrafts` (if flag set)

### Step 3: Validate Each Article

For each MDX file, validate:

**Required Frontmatter Fields:**
- [ ] `slug` - URL-friendly string
- [ ] `headline` - Under 120 characters
- [ ] `deck` - Under 300 characters
- [ ] `category` - Valid category enum
- [ ] `type` - Valid type enum
- [ ] `date` - Valid ISO date
- [ ] `author.name` - Non-empty string
- [ ] `author.email` - Valid email format
- [ ] `readTime` - Format "X min read"

**Optional but Recommended:**
- [ ] `sourceUrl` - Valid URL
- [ ] `deal` object (for deals category)
- [ ] `relatedSlugs` - Array of existing slugs

**Content Validation:**
- [ ] Has content after frontmatter
- [ ] At least 200 words
- [ ] No placeholder text ({{...}})

### Step 4: Check for Duplicates

For each valid article:

1. Check if slug already exists in `content/articles/`:
   - If exists: Skip and warn
   - If not: Proceed

2. Check against `publishedSlugs` in state:
   - If found: Skip (already published recently)
   - If not: Proceed

### Step 5: Determine Target Directory

Based on article category:

| Category | Target Directory |
|----------|------------------|
| `deals` | `content/articles/deals/` |
| `mining` | `content/articles/mining/` |
| `fintech` | `content/articles/fintech/` |
| `infrastructure` | `content/articles/infrastructure/` |
| `agriculture` | `content/articles/agriculture/` |
| `regulation` | `content/articles/regulation/` |
| `tourism` | `content/articles/tourism/` |
| `energy` | `content/articles/energy/` |
| `manufacturing` | `content/articles/manufacturing/` |

Create directory if it doesn't exist.

### Step 5.5: Source Article Image

For each validated article without an image (or with `image: null`):

**1. Generate Search Query**

Analyze article frontmatter to build a targeted, article-specific query:

Priority order for query construction:
1. If `deal.company` exists: `"{company} {location} {building|headquarters|office}"`
2. Else extract the key entity from `headline`
3. Add "Tanzania" or relevant East African location
4. Add context word based on category: "headquarters", "office", "facility", "operation", "building"

**Query examples by article type:**

| Article Headline | Generated Query |
|------------------|-----------------|
| "NMB Bank Becomes Tanzania's Most Valuable Company" | "NMB Bank Tanzania headquarters building" |
| "Barrick Expands Geita Gold Operations" | "Geita gold mine Tanzania aerial" |
| "Bank of Tanzania Holds Rate at 5.75%" | "Bank of Tanzania building Dar es Salaam" |
| "Tala Raises $18M Series C for Tanzania Expansion" | "Tala fintech Tanzania Kenya office" |
| "TANESCO Signs Solar Power Deal" | "Tanzania solar power plant installation" |

**Query generation rules:**
- Use company name when available (most specific)
- Prefer location-specific terms (Dar es Salaam, Geita, Kilimanjaro)
- Add visual context (building, office, aerial, facility)
- Keep query to 4-6 words for best results

**2. Search via Brave Image Search**

Use the MCP tool `mcp__brave-search__brave_image_search`:
```
Query: {generated search query}
Count: 5
```

From results, select the best image:
- Prefer medium/large resolution (800px+ width)
- Prefer landscape orientation
- Avoid images with prominent watermarks
- Prefer professional/editorial photos over stock

**3. Download and Save Image**

Download the selected image:
- Fetch image from result URL using WebFetch or curl
- Save to: `public/images/articles/{slug}.jpg`
- Use the article slug as filename for consistency

**4. Update Article Frontmatter**

Before publishing, add image fields to the MDX frontmatter:
```yaml
image: /images/articles/{slug}.jpg
imageAlt: {generated alt text from headline}
```

Alt text generation:
- Use headline as base
- Remove company-specific jargon if too long
- Keep under 125 characters

Example:
```yaml
# Before
image: null
imageAlt: null

# After
image: /images/articles/nmb-bank-market-cap-record-4t.jpg
imageAlt: NMB Bank becomes Tanzania's most valuable listed company
```

**5. Fallback: Category Stock Image**

If Brave Image Search fails or returns poor results (no usable images):

Load fallback mappings from:
```
skills/article-publisher/category-images.json
```

Fallback mapping:
| Category | Fallback Image |
|----------|----------------|
| `deals` | `/modern-bank-building-tanzania.png` |
| `mining` | `/gold-mining-operation-tanzania.png` |
| `fintech` | `/tanzania-digital-banking-mobile-money.png` |
| `infrastructure` | `/cement-factory-industrial-tanzania.png` |
| `agriculture` | `/coffee-plantation-kilimanjaro-tanzania.png` |
| `regulation` | `/finance-minister-central-bank-coordination.png` |
| `tourism` | `/tanzania-tourism-serengeti-safari.png` |
| `energy` | `/tanzania-renewable-energy-solar-power.png` |
| `manufacturing` | `/tanzania-manufacturing-industry-factory.png` |

When using fallback:
```yaml
image: /gold-mining-operation-tanzania.png
imageAlt: Gold mining operations in Tanzania
```

**6. Skip Conditions**

Skip image sourcing if:
- Article already has a valid `image` field (not null)
- Article is a re-publish/update of existing content

---

### Step 6: Publish Articles

For each validated article:

1. Copy from `_output/drafts/articles/{slug}.mdx`
2. To `content/articles/{category}/{slug}.mdx`
3. Record slug in published list

### Step 7: Generate Fingerprint

For deal articles, create a fingerprint for future deduplication:

```json
{
  "slug": {
    "company": "company name (lowercase)",
    "amount": 18000000,
    "type": "fundraising"
  }
}
```

### Step 8: Update State

Update `_output/state/deals-pipeline.json`:

```json
{
  "lastPublishRun": "2026-01-23T10:00:00Z",
  "publishedSlugs": [...existing, ...newSlugs],
  "pendingDrafts": [],
  "fingerprints": {...existing, ...newFingerprints}
}
```

### Step 9: Clean Up Drafts

After successful publish:
- Move published drafts to `_output/drafts/published/` (archive)
- OR delete if `--no-archive` flag

---

## Output Summary

When complete, report to user:

```
Articles Published

Drafts found: 4
Validated: 4
Skipped (duplicate): 0
Published: 4

Published articles:
1. /article/tala-tanzania-series-c-18m
2. /article/equity-bank-acquires-tarajibu-40m
3. /article/pula-advisors-partnership-munich-re
4. /article/dawaplus-seed-1m

Images sourced: 4 (3 from search, 1 fallback)
Content location: content/articles/deals/

State updated:
- Published slugs: +4 (total: 16)
- Pending drafts cleared

Articles are now live. Run `pnpm dev` to verify.
```

---

## Flags/Options

| Flag | Description |
|------|-------------|
| `--dry-run` | Validate but don't move files |
| `--slug <slug>` | Publish specific article only |
| `--no-archive` | Delete drafts instead of archiving |
| `--force` | Overwrite existing articles |
| `--pending-only` | Only process pendingDrafts list |

---

## Validation Schema

### Frontmatter Schema

```typescript
interface ArticleFrontmatter {
  slug: string;              // Required, URL-safe
  headline: string;          // Required, max 120 chars
  deck: string;              // Required, max 300 chars
  category: Category;        // Required, enum
  type: ArticleType;         // Required, enum
  date: string;              // Required, YYYY-MM-DD
  author: {
    name: string;            // Required
    role: string;            // Required
    email: string;           // Required, valid email
    avatar?: string;         // Optional
  };
  readTime: string;          // Required, "X min read"
  isPremium: boolean;        // Required
  sourceUrl?: string;        // Optional, valid URL
  image?: string;            // Optional, populated at publish time
  imageAlt?: string;         // Optional, alt text for image
  deal?: {
    amount?: number;
    currency: Currency;
    dealType?: DealType;
    investors?: string[];
    company?: string;
  };
  relatedSlugs?: string[];
}

type Category = 'deals' | 'mining' | 'fintech' | 'infrastructure' |
                'agriculture' | 'regulation' | 'tourism' | 'energy' |
                'manufacturing';

type ArticleType = 'News' | 'Analysis' | 'Exclusive' | 'Report' |
                   'Data' | 'Opinion';

type DealType = 'fundraising' | 'acquisition' | 'partnership' |
                'joint-venture' | 'ipo' | 'grant';

type Currency = 'USD' | 'TZS' | 'EUR' | 'GBP' | 'KES';
```

---

## Error Handling

**If draft directory is empty:**
- Report: "No drafts to publish"
- Suggest running /deals-writer first

**If validation fails:**
- List specific errors per article
- Skip invalid articles
- Continue with valid ones

**If target directory doesn't exist:**
- Create it automatically
- Log the creation

**If slug already exists:**
- Skip by default
- Use `--force` to overwrite

**If state file is corrupted:**
- Recreate with empty values
- Warn user

---

## Tools Required

- **Read**: Load state file and validate frontmatter
- **Write**: Save updated state, update article frontmatter
- **Glob**: List draft files
- **Bash**: Copy/move files, create directories, download images
- **mcp__brave-search__brave_image_search**: Search for article-specific images
- **WebFetch**: Download images from search results

---

## Example Execution

```
User: /article-publisher

Claude: I'll publish the pending article drafts.

**Loading state...**
- Pending drafts: 4
- Published slugs: 12

**Scanning drafts directory...**
- Found: 4 MDX files

**Validating articles...**

1. tala-tanzania-series-c-18m.mdx
   ✓ Frontmatter valid
   ✓ Content valid (387 words)
   ✓ No duplicate

2. equity-bank-acquires-tarajibu-40m.mdx
   ✓ Frontmatter valid
   ✓ Content valid (412 words)
   ✓ No duplicate

3. pula-advisors-partnership-munich-re.mdx
   ✓ Frontmatter valid
   ✓ Content valid (356 words)
   ✓ No duplicate

4. dawaplus-seed-1m.mdx
   ✓ Frontmatter valid
   ✓ Content valid (298 words)
   ✓ No duplicate

**Sourcing images...**

1. tala-tanzania-series-c-18m.mdx
   - Query: "Tala fintech Tanzania Kenya office"
   - Found: Image from search results
   - Saved: /images/articles/tala-tanzania-series-c-18m.jpg
   ✓ Image added to frontmatter

2. equity-bank-acquires-tarajibu-40m.mdx
   - Query: "Equity Bank Tanzania headquarters"
   - Found: Image from search results
   - Saved: /images/articles/equity-bank-acquires-tarajibu-40m.jpg
   ✓ Image added to frontmatter

3. pula-advisors-partnership-munich-re.mdx
   - Query: "Pula Advisors agriculture insurance Tanzania"
   - Search returned no usable images
   - Fallback: /coffee-plantation-kilimanjaro-tanzania.png
   ✓ Fallback image used

4. dawaplus-seed-1m.mdx
   - Query: "DawaPlus pharmacy Tanzania"
   - Found: Image from search results
   - Saved: /images/articles/dawaplus-seed-1m.jpg
   ✓ Image added to frontmatter

**Publishing...**
- Moving to content/articles/deals/
- Creating fingerprints
- Archiving drafts

Articles Published

Drafts found: 4
Validated: 4
Skipped: 0
Published: 4

Published articles:
1. /article/tala-tanzania-series-c-18m
2. /article/equity-bank-acquires-tarajibu-40m
3. /article/pula-advisors-partnership-munich-re
4. /article/dawaplus-seed-1m

State updated:
- Published slugs: +4 (total: 16)
- Pending drafts cleared
- Fingerprints added: 4

Articles are now live. Run `pnpm dev` to verify.
```

---

## Integration with Pipeline

This skill is the final step in the deals pipeline:

```
/deals-research  →  /deals-writer  →  /article-publisher
    (discover)        (write)            (publish)
```

For automated operation, the GitHub Actions workflow runs all three in sequence.
