# Deals Writer Skill

Generate professional articles from research data. Writes in RetailDive/Financial Times style — flowing prose with explanatory context and analytical depth.

## Trigger

Use when user says: `/deals-writer`, "write deals", "write articles", "generate articles", or "write from research"

## Overview

This skill transforms structured research into publication-ready MDX articles. It takes output from `/deals-research` (any mode: deals, news, or mixed) and generates 3-5 articles ready for publishing.

**Article types:**
- **Deal articles** (400-600 words): Fundraising, M&A, partnerships, JVs — prose-based, analytical
- **News articles** (250-400 words): Policy, corporate announcements, market news — shorter but still flowing prose

---

## Anti-Hallucination Rules (CRITICAL)

Before writing ANY article, internalize these non-negotiable rules:

### Rule 1: Quotes Must Be From Source
- **ONLY** use quotes that appear in the source material
- If source has no quotes, write the article without quotes
- Analysis doesn't require quotes — don't fabricate them
- Never invent executive statements or analyst opinions

### Rule 2: Numbers Must Be Verifiable
- **ONLY** use numbers stated in the source
- Simple math is allowed (e.g., YoY % if both years given)
- NO projected or extrapolated numbers
- NO "industry estimates" without a cited source
- NO rounded figures not in original

### Rule 3: Analysis vs. Fabrication
- **Allowed**: Logical implications of stated facts ("This signals...", "This suggests...")
- **Allowed**: Explaining what news means for stakeholders
- **NOT Allowed**: Invented market reactions or competitive dynamics
- **NOT Allowed**: Speculative future scenarios
- **NOT Allowed**: Opinions attributed to unnamed sources

**Verification checkpoint**: Before saving each article, confirm:
- [ ] Every quote exists in source (or omitted if none)
- [ ] Every number is from source (no projections)
- [ ] Analysis derives from facts, not speculation

---

## Workflow

### Step 1: Load Research Data

Read the most recent research file (check in order):
```
_output/research/YYYY-MM-DD-mixed.json   (preferred)
_output/research/YYYY-MM-DD-deals.json   (deals only)
_output/research/YYYY-MM-DD-news.json    (news only)
```

Or use a specific file if provided via flag.

**Detect content type:**
- If file has both `deals` and `news` arrays: mixed mode
- If file has only `deals`: deals mode
- If file has only `news`: news mode

### Step 2: Load Style Guide

Read the writing style guide:
```
skills/deals-writer/STYLE_GUIDE.md
```

Key principles to internalize:
- **Prose-based narrative** — flowing paragraphs, NOT bullet lists
- **400-600 words** for deals, 250-400 for news
- **RetailDive/FT hybrid style** — professional trade journalism
- **Anti-hallucination guardrails** — quotes and numbers from source only

### Step 3: Select Items to Write

From the research data, select 3-5 items total:

**For mixed mode:** Combine deals and news, prioritize by score
**For deals mode:** Select from deals array only
**For news mode:** Select from news array only

**Selection criteria:**
- Prioritize by score (highest first)
- Ensure category diversity if possible
- Skip any with incomplete data

**Minimum requirements for deal article:**
- Company name
- Deal type
- At least one investor OR source URL
- Enough facts for flowing prose

**Minimum requirements for news article:**
- Headline
- Category
- Source URL
- At least 3 key facts

### Step 4: Generate Slug

For each item, generate a URL-friendly slug:

**Deal format**: `{company}-{deal-type}-{amount-abbrev}`

Examples:
- `tala-tanzania-series-c-18m`
- `equity-bank-acquires-tarajibu-40m`
- `nmb-bank-market-cap-record-4t`

**News format**: `{topic}-{action}-{month}-{year}`

Examples:
- `bot-rate-hold-jan-2026`
- `tanesco-solar-deal-jan-2026`

### Step 5: Write Deal Articles

For each selected deal, write an article following the prose-based structure:

```markdown
---
slug: {generated-slug}
headline: {Company} {Action} {Amount} {Purpose}
deck: One-sentence summary with key context (under 200 chars)
category: deals
type: News
date: {today's date YYYY-MM-DD}
author:
  name: TBJ Newsroom
  role: Staff
  email: newsroom@tanzaniabusinessjournal.com
readTime: 3 min read
isPremium: false
sourceUrl: {original source URL}
image: null      # Populated at publish time by article-publisher
imageAlt: null   # Auto-generated from headline at publish time
deal:
  amount: {number or null}
  currency: USD
  dealType: {fundraising|acquisition|partnership|joint-venture|ipo|grant|market-milestone}
  investors: [{list of investors}]
  company: {company name}
---

{Opening paragraph: The news + key fact + timing. Lead with what happened.}

{Details paragraph(s): The specifics — numbers, parties involved, terms.
Include context for numbers (from/to, YoY comparison when available).
Flow naturally between facts. 1-2 paragraphs.}

{Context paragraph: Industry backdrop, related developments, competitive
landscape. Connect to broader trends. What's happening in the sector
that makes this significant?}

{Significance paragraph: What this means for stakeholders. Logical
implications of stated facts. Use "This signals..." or "For investors..."
framing. Analysis grounded in facts, not speculation.}

{Forward-looking paragraph (optional): Only include if announced plans
exist in the source. What the company has stated about next steps.
Never fabricate future plans.}
```

**IMPORTANT**:
- Write in flowing prose paragraphs, NOT bullet lists
- No section headers like "## The Deal" — let the story flow naturally
- Target 400-600 words
- Every number needs context when available
- Only include quotes if they exist in the source

### Step 6: Write News Articles

For news items (type: "news"), use this shorter prose structure:

```markdown
---
slug: {generated-slug}
headline: {Descriptive headline}
deck: One-sentence summary (under 150 chars)
category: {regulation|infrastructure|fintech|mining|agriculture|energy|tourism}
type: News
date: {today's date YYYY-MM-DD}
author:
  name: TBJ Newsroom
  role: Staff
  email: newsroom@tanzaniabusinessjournal.com
readTime: 2 min read
isPremium: false
sourceUrl: {original source URL}
image: null      # Populated at publish time by article-publisher
imageAlt: null   # Auto-generated from headline at publish time
---

{Opening paragraph: What happened + key facts + timing. Lead with the news.}

{Details paragraph: Supporting information, numbers with context,
parties involved. Flow naturally.}

{Context/significance paragraph: Why this matters for Tanzania business.
Industry backdrop. Logical implications. What stakeholders should understand.}
```

**News article guidelines:**
- 250-400 words total (shorter than deal articles)
- Still prose-based — no bullet lists
- Focus on facts and immediate impact
- Category matches content topic (not always "deals")
- Lead with the news, be direct

### Step 7: Apply Style Rules & Anti-Hallucination Check

Before finalizing each article, verify:

#### Anti-Hallucination (MANDATORY):
- [ ] ALL quotes are from source material (or article has no quotes)
- [ ] ALL numbers are from source (no projections/extrapolations)
- [ ] Analysis is logical implication, not speculation
- [ ] No invented analyst opinions or market reactions
- [ ] Forward-looking content only includes announced plans

#### For Deal Articles:

**Headlines:**
- [ ] Under 15 words
- [ ] Includes company + action + amount (if known)
- [ ] Present tense for recent deals

**Deck:**
- [ ] One sentence only
- [ ] Under 200 characters
- [ ] Includes the "so what"

**Body:**
- [ ] 400-600 words total
- [ ] Flows as prose paragraphs (NO bullet lists)
- [ ] Numbers have context (comparison/baseline when available)
- [ ] No superlatives or hype words
- [ ] No fabricated quotes

#### For News Articles:

**Headlines:**
- [ ] Under 12 words
- [ ] Action-focused (what happened)
- [ ] Present tense

**Deck:**
- [ ] One sentence only
- [ ] Under 150 characters

**Body:**
- [ ] 250-400 words total
- [ ] Flows as prose paragraphs (NO bullet lists)
- [ ] Direct and factual
- [ ] Numbers have context

### Step 8: Save Draft Articles

Save each article to:
```
_output/drafts/articles/{slug}.mdx
```

### Step 9: Update State

Update `_output/state/deals-pipeline.json`:
```json
{
  "lastWriteRun": "2026-01-23T09:15:00Z",
  "pendingDrafts": ["{slug1}", "{slug2}", "{slug3}"]
}
```

---

## Output Summary

When complete, report to user:

```
Deal Articles Generated

Source: _output/research/2026-01-23-mixed.json
Articles written: 4

1. nmb-bank-market-cap-record-4t.mdx
   → NMB Bank Becomes Tanzania's Most Valuable Listed Company
   → 487 words, prose format
   → Quotes: 0 (none in source) ✓
   → Numbers verified ✓

2. tala-tanzania-series-c-18m.mdx
   → Tala Tanzania Raises $18M Series C to Expand Lending
   → 523 words, prose format
   → Quotes: 1 (from source) ✓
   → Numbers verified ✓

3. bot-rate-hold-jan-2026.mdx
   → Bank of Tanzania Holds Benchmark Rate at 5.75%
   → 312 words, prose format
   → Quotes: 0 (none in source) ✓
   → Numbers verified ✓

4. equity-bank-acquires-tarajibu-40m.mdx
   → Equity Bank Tanzania Acquires TaraJibu for $40M
   → 445 words, prose format
   → Quotes: 1 (from source) ✓
   → Numbers verified ✓

Output: _output/drafts/articles/
State updated with 4 pending drafts.

Anti-hallucination checks: PASSED
Ready for /article-publisher to publish to site.
```

---

## Flags/Options

| Flag | Description |
|------|-------------|
| `--from-research <file>` | Use specific research file |
| `--count <n>` | Generate n articles (default: 3-5) |
| `--sector <name>` | Focus on specific sector |
| `--dry-run` | Preview articles without saving |
| `--skip-state` | Don't update state file |

---

## Error Handling

**If research file not found:**
- Error: "No research file found. Run /deals-research first."

**If research has < 3 items:**
- Write all available items
- Note: "Limited items available from research"

**If item data is incomplete:**
- Skip item and note in output
- Continue with other items

**If duplicate slug exists:**
- Append date: `{slug}-{MMDD}`
- Or skip if very recent duplicate

**If source has no quotes:**
- Write article without quotes (this is fine)
- Note: "Quotes: 0 (none in source) ✓"

**If cannot verify a number:**
- Omit the number rather than fabricate
- Note in output which numbers were omitted

---

## Tools Required

- **Read**: Load research and style guide
- **Write**: Save article files
- **Glob**: Check for existing articles

---

## Example Execution

```
User: /deals-writer

Claude: I'll generate articles from the latest research.

**Loading research...**
- File: _output/research/2026-01-23-mixed.json
- Mode: mixed
- Deals available: 4
- News available: 3

**Loading style guide...**
- RetailDive/FT prose style
- Anti-hallucination guardrails active

**Selecting items to write...**
- Selected 5 items by score (3 deals, 2 news)

**Writing articles...**

1. Writing [deal]: NMB Bank Market Cap Record
   - Slug: nmb-bank-market-cap-record-4t
   - Word count: 487
   - Style: Prose paragraphs ✓
   - Anti-hallucination check:
     → Quotes: 0 (none in source) ✓
     → Numbers: All from source ✓
     → Analysis: Fact-based ✓
   ✓ Saved to _output/drafts/articles/

2. Writing [news]: Bank of Tanzania Rate Hold
   - Slug: bot-rate-hold-jan-2026
   - Word count: 312
   - Style: Prose paragraphs ✓
   - Anti-hallucination check:
     → Quotes: 1 (from source) ✓
     → Numbers: All from source ✓
     → Analysis: Fact-based ✓
   ✓ Saved to _output/drafts/articles/

3. Writing [deal]: Tala Tanzania Series C
   - Slug: tala-tanzania-series-c-18m
   - Word count: 523
   - Style: Prose paragraphs ✓
   - Anti-hallucination check:
     → Quotes: 1 (from source) ✓
     → Numbers: All from source ✓
     → Analysis: Fact-based ✓
   ✓ Saved to _output/drafts/articles/

4. Writing [news]: TANESCO Solar Deal
   - Slug: tanesco-solar-deal-jan-2026
   - Word count: 289
   - Style: Prose paragraphs ✓
   - Anti-hallucination check:
     → Quotes: 0 (none in source) ✓
     → Numbers: All from source ✓
     → Analysis: Fact-based ✓
   ✓ Saved to _output/drafts/articles/

5. Writing [deal]: Equity Bank Acquires TaraJibu
   - Slug: equity-bank-acquires-tarajibu-40m
   - Word count: 445
   - Style: Prose paragraphs ✓
   - Anti-hallucination check:
     → Quotes: 0 (none in source) ✓
     → Numbers: All from source ✓
     → Analysis: Fact-based ✓
   ✓ Saved to _output/drafts/articles/

Articles Generated

Deals written: 3
News written: 2
Output: _output/drafts/articles/
State updated with 5 pending drafts.

Anti-hallucination checks: ALL PASSED
Ready for /article-publisher to publish to site.
```
