# Deals Research Skill

Research and discover East African (Tanzania-focused) business deals, fundraising rounds, M&A activity, partnerships, and joint ventures.

## Trigger

Use when user says: `/deals-research`, "find deals", "research deals", or "deal discovery"

## Modes

This skill supports three research modes:

### Deals Mode
```
/deals-research --mode deals
```
Discovers capital events only: fundraising, M&A, partnerships, JVs, IPOs, grants.

### News Mode
```
/deals-research --mode news
```
Discovers general business news: policy changes, corporate announcements, market developments, earnings, infrastructure updates.

### Mixed Mode (Default)
```
/deals-research
/deals-research --mode mixed
```
Combines deals and news for comprehensive coverage. Best for markets with limited deal flow.

## Overview

This skill executes a research workflow to discover and catalog business deals from Tanzania and East Africa. Output is structured JSON ready for the deals-writer skill.

---

## Workflow

### Step 1: Load Configuration

Read the sources configuration:
```
skills/deals-research/sources.json
```

Read the state file:
```
_output/state/deals-pipeline.json
```

Note the `lastResearchRun` timestamp and `publishedSlugs` for deduplication.

### Step 2: Calculate Time Window

Determine the search window:
- If `lastResearchRun` exists: search from that timestamp to now
- If no previous run: search last 48 hours
- Maximum lookback: 7 days

### Step 3: Execute Searches

Use **WebSearch** with queries based on the active mode:

#### Mode: deals
**Primary queries (run all):**
1. "Tanzania startup funding 2026"
2. "Tanzania acquisition deal"
3. "Tanzania investment partnership"
4. "East Africa venture capital Tanzania"
5. "Dar es Salaam fintech funding"

**Secondary queries (run 2-3):**
- "Tanzania M&A announcement"
- "Tanzania joint venture agreement"
- "Tanzania IPO listing"
- "Tanzania private equity deal"

#### Mode: news
**Primary queries (run all):**
1. "Tanzania business news January 2026"
2. "Bank of Tanzania announcement"
3. "Tanzania corporate results earnings"
4. "Tanzania infrastructure project"
5. "Tanzania regulation policy"

**Secondary queries (run 2-3):**
- "Tanzania trade export import"
- "Tanzania mining sector news"
- "TANESCO Tanzania power"
- "Tanzania tourism investment"

**Company watch queries:**
- "NMB Bank Tanzania"
- "CRDB Bank Tanzania"
- "Vodacom Tanzania"
- "Airtel Tanzania"

#### Mode: mixed (Default)
Run **both** deal and news queries. Categorize results appropriately.

### Step 4: Check Tier 1 Sources

Use **Firecrawl** or **WebFetch** to scrape deal-focused sources:

1. **Disrupt Africa** - Filter for Tanzania
   - Primary source for startup funding
   - Extract: company, amount, investors, round type

2. **TechCabal** - Filter for Tanzania
   - Tech and fintech deals
   - Extract: company, valuation, investors

3. **The Citizen Tanzania Business**
   - Local deals and partnerships
   - Corporate announcements

4. **Business Insider Tanzania**
   - Investment news
   - Corporate M&A

### Step 5: Check Tier 2 Sources

5. **Tanzania Invest**
   - FDI announcements
   - Government partnerships

6. **East African Business Week**
   - Regional deals involving Tanzania

7. **Reuters Africa** / **Bloomberg Africa**
   - Major international deals
   - Filter for Tanzania keywords

### Step 5.5: Check News Sources (News/Mixed Mode Only)

If mode is `news` or `mixed`, also check:

**Local news outlets:**
- The Citizen Tanzania Business
- Business Insider Tanzania
- Daily News Tanzania
- The Guardian Tanzania (IPP Media)
- Mwananchi

**Government sources:**
- Bank of Tanzania (policy announcements)
- Tanzania Revenue Authority (tax/trade news)
- Tanzania Investment Centre (FDI updates)
- Ministry of Finance (budget/fiscal news)

**Sector sources:**
- Fintech News Africa (filter: Tanzania)
- Energy Capital & Power (filter: Tanzania)
- Mining Weekly (filter: Tanzania)

### Step 6: Filter Results

Filter criteria depends on the active mode:

#### Mode: deals
**Include if:**
- [ ] Fundraising round (seed, Series A/B/C, etc.)
- [ ] Acquisition or merger
- [ ] Strategic partnership with named partners
- [ ] Joint venture formation
- [ ] IPO or secondary offering
- [ ] Private equity investment
- [ ] Grant or development funding (>$1M)

#### Mode: news
**Include if:**
- [ ] Government policy affecting business
- [ ] Corporate earnings or financial results
- [ ] Executive appointments at major companies
- [ ] Infrastructure project milestones
- [ ] Trade/export announcements
- [ ] Regulatory changes (BoT, TRA, government)
- [ ] Market data or economic indicators
- [ ] Major corporate announcements

#### Mode: mixed
Apply **both** deal and news inclusion criteria. Tag each result as `"type": "deal"` or `"type": "news"`.

#### All modes - Exclude if:
- Opinion or analysis without news value
- Product launch without funding (deals mode only)
- Rumor without confirmation
- Source article older than 7 days (see Step 7.5)
- Non-Tanzania focused
- Duplicate of recently published story

### Step 7: Extract Data

Extract structured data based on content type:

#### For Deals:
```json
{
  "type": "deal",
  "headline": "Company X Raises $YM Series A",
  "company": "Company X",
  "dealType": "fundraising|acquisition|partnership|joint-venture|ipo|grant",
  "amount": 5000000,
  "currency": "USD",
  "investors": ["Investor A", "Investor B"],
  "sector": "fintech|agritech|healthtech|logistics|energy|manufacturing|other",
  "useOfFunds": "Brief description of how funds will be used",
  "source": "Disrupt Africa",
  "sourceUrl": "https://...",
  "datePublished": "2026-01-22",
  "location": "Dar es Salaam, Tanzania",
  "keyFacts": [
    "Founded in 2022",
    "Previously raised $500K seed",
    "Will expand to Kenya"
  ]
}
```

#### For News:
```json
{
  "type": "news",
  "headline": "Bank of Tanzania Raises Interest Rate to 7.5%",
  "category": "regulation|infrastructure|fintech|mining|agriculture|energy|tourism",
  "storyType": "policy|earnings|corporate|infrastructure|trade|other",
  "source": "The Citizen",
  "sourceUrl": "https://...",
  "datePublished": "2026-01-22",
  "keyFacts": [
    "MPR increased from 6.5% to 7.5%",
    "First rate hike since March 2025",
    "Inflation currently at 4.2%"
  ],
  "impactSummary": "Higher borrowing costs for businesses and consumers",
  "relatedEntities": ["Bank of Tanzania", "Commercial banks"],
  "numbers": {
    "value": 7.5,
    "unit": "percent",
    "comparison": "up from 6.5%"
  }
}
```

### Step 7.5: Validate Source Freshness

**Goal:** Reject stale source articles. The pipeline runs approximately every 24 hours, so we should only publish genuinely recent news.

**Extract publication date from:**
1. URL date patterns (e.g., `/2025/10/16/` → October 16, 2025)
2. `datePublished` field in extracted data
3. Article byline or timestamp from page metadata

**URL Date Pattern Examples:**
- `fintech.global/2025/10/16/article` → 2025-10-16
- `disrupt-africa.com/2026/01/20/headline` → 2026-01-20
- `techcabal.com/2026-01-18-company-raises` → 2026-01-18

**Validation rules:**
| Source Age | Action |
|------------|--------|
| > 7 days | **REJECT** with reason "Source too old" |
| 3-7 days | Apply -2 score penalty |
| < 3 days | No penalty |
| Unknown | Flag for manual review, do not auto-publish |

**Example rejection:**
```
REJECTED: Kuunda Raises $7.5M
- Source URL: fintech.global/2025/10/16/...
- Source published: 2025-10-16 (99 days ago)
- Reason: Source article too old (>7 days)
```

**Track rejections** in output for transparency:
```json
{
  "rejectedForStaleness": [
    {
      "headline": "Kuunda Raises $7.5M",
      "sourceUrl": "https://fintech.global/2025/10/16/...",
      "datePublished": "2025-10-16",
      "ageInDays": 99,
      "reason": "Source article older than 7 days"
    }
  ]
}
```

### Step 8: Deduplicate

Check each deal against:

1. **Exact slug match**: Generate slug from company + deal type
   - Check against `publishedSlugs` in state file

2. **Fingerprint match**: Same company + similar amount + within 7 days
   - Check against `fingerprints` in state file

Skip deals that match either criterion.

### Step 9: Score & Rank

Score each deal (higher = more newsworthy):

| Factor | Points |
|--------|--------|
| Deal size > $10M | +3 |
| Deal size > $1M | +2 |
| Deal size disclosed | +1 |
| Named investors | +2 |
| Tanzania HQ | +2 |
| First-time coverage | +2 |
| Exclusive/breaking | +3 |
| Strategic significance | +1-3 |
| **Source 3-7 days old** | **-2** |

Rank deals by score, descending.

### Step 10: Save Research Output

Save to (based on mode):
```
_output/research/YYYY-MM-DD-deals.json   (deals mode)
_output/research/YYYY-MM-DD-news.json    (news mode)
_output/research/YYYY-MM-DD-mixed.json   (mixed mode)
```

Format (mixed mode shown - deals/news modes use subset):
```json
{
  "date": "2026-01-23",
  "mode": "mixed",
  "timeWindow": {
    "from": "2026-01-22T08:00:00Z",
    "to": "2026-01-23T08:00:00Z"
  },
  "searchesPerformed": ["query1", "query2", ...],
  "sourcesChecked": ["source1", "source2", ...],
  "dealsFound": 8,
  "dealsAfterDedup": 6,
  "newsFound": 5,
  "newsAfterDedup": 4,
  "rejectedForStaleness": [
    {
      "headline": "Old Deal Title",
      "sourceUrl": "https://...",
      "datePublished": "2025-10-16",
      "ageInDays": 99,
      "reason": "Source article older than 7 days"
    }
  ],
  "deals": [
    {
      "type": "deal",
      "headline": "...",
      "company": "...",
      "dealType": "...",
      "amount": 5000000,
      "currency": "USD",
      "investors": [...],
      "sector": "...",
      "useOfFunds": "...",
      "source": "...",
      "sourceUrl": "...",
      "datePublished": "...",
      "location": "...",
      "keyFacts": [...],
      "score": 12
    }
  ],
  "news": [
    {
      "type": "news",
      "headline": "...",
      "category": "regulation",
      "storyType": "policy",
      "source": "...",
      "sourceUrl": "...",
      "datePublished": "...",
      "keyFacts": [...],
      "impactSummary": "...",
      "score": 8
    }
  ]
}
```

### Step 11: Update State

Update `_output/state/deals-pipeline.json`:
```json
{
  "lastResearchRun": "2026-01-23T08:00:00Z",
  ...
}
```

---

## Output Summary

When complete, report to user:

```
Research Complete (Mode: mixed)

Time window: [from] to [to]
Sources checked: X
Searches performed: X

Deals found: X → After filtering: X
News found: X → After filtering: X
Rejected for staleness: X

Top items by score:
1. [Company] - [Type] - $[Amount] (Score: X) [deal]
2. [Headline] (Score: X) [news]
3. [Company] - [Type] - $[Amount] (Score: X) [deal]

Output: _output/research/YYYY-MM-DD-mixed.json

Ready for /deals-writer to generate articles.
```

---

## Flags/Options

| Flag | Description |
|------|-------------|
| `--mode <mode>` | Research mode: `deals`, `news`, or `mixed` (default: mixed) |
| `--lookback <days>` | Override default lookback period |
| `--min-amount <usd>` | Filter deals below minimum amount |
| `--sector <name>` | Focus on specific sector |
| `--dry-run` | Search but don't save output |

---

## Error Handling

**If search returns < 3 deals:**
- Expand lookback to 7 days
- Add additional search queries
- Note limited deal activity in output

**If a source is unavailable:**
- Log the error in output
- Continue with other sources
- Don't block the workflow

**If deduplication removes all deals:**
- Report "No new deals found"
- Include note about recent coverage

---

## Tools Required

- **WebSearch**: Primary deal discovery
- **WebFetch** or **Firecrawl (MCP)**: Scrape specific sources
- **Read**: Load state and config files
- **Write**: Save output files

---

## Example Execution

```
User: /deals-research

Claude: I'll search for recent Tanzania business deals and news (mixed mode).

**Loading configuration...**
- Mode: mixed (default)
- Last run: 2026-01-22T08:00:00Z
- Published slugs: 12

**Searching for deals...**
- Query: "Tanzania startup funding 2026" → 8 results
- Query: "Tanzania acquisition deal" → 3 results
- Checking Disrupt Africa → 4 deals
- Checking TechCabal → 2 deals

**Searching for news...**
- Query: "Bank of Tanzania announcement" → 5 results
- Query: "Tanzania corporate results earnings" → 3 results
- Checking The Citizen Tanzania → 6 stories
- Checking Daily News Tanzania → 4 stories

**Validating source freshness...**
- REJECTED: Kuunda Raises $7.5M (source: Oct 2025, 99 days old)
- REJECTED: Old infrastructure deal (source: Dec 2025, 45 days old)

**Processing results...**
- Deals found: 14 → After filtering: 6
- News found: 12 → After filtering: 5
- Rejected for staleness: 3

Research Complete (Mode: mixed)

Time window: Jan 22 08:00 to Jan 23 08:00
Sources checked: 12
Searches performed: 9

Deals: 6 new | News: 5 new | Rejected: 3 stale

Top items by score:
1. Tala Tanzania - Series C - $18M (Score: 14) [deal]
2. BoT Raises Interest Rate to 7.5% (Score: 10) [news]
3. DawaPlus - Seed - $1.2M (Score: 9) [deal]

Output: _output/research/2026-01-23-mixed.json

Ready for /deals-writer to generate articles.
```
