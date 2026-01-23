# Tanzania Business Journal Newsletter

Generate a weekly business newsletter covering Tanzania's business news, deals, and announcements.

## Trigger

Use when user says: `/newsletter-tbj`, "generate Tanzania newsletter", "TBJ newsletter", or "Tanzania business round-up"

## Overview

This skill executes a two-phase chained workflow:
1. **Research Phase**: Gather business news from Tanzania sources
2. **Write Phase**: Transform research into formatted newsletter

Output files are saved to `_output/` with today's date.

---

## Phase 1: Research

### Step 1.1: Load Source Configuration

Read the sources configuration:
```
skills/newsletter-tbj/sources.json
```

This contains:
- Tier 1-3 news sources with URLs
- Search queries for web search
- Category definitions (Top Stories, Deals, In Brief)
- Exclusion patterns

### Step 1.2: Gather News

Use **WebSearch** to find recent Tanzania business news:

1. **Run primary searches** (pick 3-4 from sources.json searchQueries):
   - "Tanzania business news this week"
   - "Tanzania startup funding 2026"
   - "Tanzania investment deal"
   - "Dar es Salaam business"

2. **Check Tier 1 sources** using Firecrawl or WebFetch:
   - Daily News Tanzania business section
   - Business Insider Tanzania
   - The Citizen Tanzania business
   - IPP Media / Guardian Tanzania

3. **Check Tier 2 sources** for deals/startups:
   - Disrupt Africa (search: Tanzania)
   - TechCabal (search: Tanzania)
   - Fintech News Africa

4. **Check Tier 3 for regional context**:
   - The East African business section
   - allAfrica Tanzania business

### Step 1.3: Filter & Categorize

For each story found, determine:

1. **Is it relevant?**
   - Must be about Tanzania business/economy
   - Must be from past 7 days
   - Must not match exclusion patterns (obituary, opinion, sports, etc.)

2. **Which category?**
   - **TOP STORIES**: Major policy, large deals (>$5M), significant corporate news
   - **DEALS & INVESTMENT**: Funding rounds, M&A, partnerships, JVs
   - **IN BRIEF**: Product launches, appointments, branch openings, minor updates

3. **Deduplicate**: Same story from multiple sources counts once

### Step 1.4: Save Research Output

Save structured research to:
```
_output/research/YYYY-MM-DD-tbj-research.json
```

Format:
```json
{
  "date": "2026-01-22",
  "searchesPerformed": ["query1", "query2"],
  "sourcesChecked": ["source1", "source2"],
  "storiesFound": 15,
  "stories": {
    "topStories": [
      {
        "headline": "...",
        "summary": "...",
        "source": "...",
        "url": "...",
        "date": "...",
        "keyFacts": ["...", "...", "..."]
      }
    ],
    "deals": [...],
    "inBrief": [...]
  }
}
```

---

## Phase 2: Write Newsletter

### Step 2.1: Load Style Guide

Read the style guide:
```
skills/newsletter-tbj/STYLE_GUIDE.md
```

Key rules to follow:
- Headlines: Max 12 words, present tense, lead with actor
- Bullets: 15-20 words, start with action/fact, active voice
- Numbers: Always include units ($12M, 23%, TZS 2.1T)
- Tone: Professional, direct, no superlatives

### Step 2.2: Select Final Stories

From research, select:
- **Top Stories**: 3-5 most significant (aim for 3)
- **Deals & Investment**: 2-4 funding/M&A stories
- **In Brief**: 4-8 quick hits

Ensure diversity:
- Mix of sectors (banking, tech, infrastructure, etc.)
- Mix of company sizes
- No more than 2 stories from same source

### Step 2.3: Write Content

**For each Top Story:**
1. Write headline (max 12 words, present tense)
2. **Include source URL** for headline link
3. Write 3 bullets:
   - Bullet 1: What happened (the news)
   - Bullet 2: Key detail/number
   - Bullet 3: What's next/timeline

**For each Deal:**
1. Write headline with company + amount if disclosed
2. Write 3 bullets:
   - Bullet 1: What the company does
   - Bullet 2: Who invested / deal terms
   - Bullet 3: Use of funds / next steps

**For each In Brief:**
1. Bold company name
2. Brief description (8-12 words)

### Step 2.4: Generate Markdown

Create newsletter using template structure:
```
skills/newsletter-tbj/templates/newsletter.md
```

Replace placeholders:
- `{{DATE}}`: Format as "January 22, 2026"
- `{{URL}}`: Source article URL for headline links
- `{{#TOP_STORIES}}...{{/TOP_STORIES}}`: Loop through stories
- etc.

Save to:
```
_output/newsletters/YYYY-MM-DD-tbj.md
```

### Step 2.5: Generate HTML

Create HTML version using:
```
skills/newsletter-tbj/templates/newsletter.html
```

Apply the same content with proper HTML structure.

Save to:
```
_output/newsletters/YYYY-MM-DD-tbj.html
```

---

## Output Summary

When complete, report to user:

```
Newsletter generated for [DATE]

Research:
- Sources checked: X
- Stories found: X
- Categorized: X top stories, X deals, X brief items

Output files:
- _output/research/YYYY-MM-DD-tbj-research.json
- _output/newsletters/YYYY-MM-DD-tbj.md
- _output/newsletters/YYYY-MM-DD-tbj.html

Note: Headlines are clickable links to source articles.

Top Stories:
1. [Headline 1]
2. [Headline 2]
3. [Headline 3]

Ready for review. Open the HTML file to preview in browser.
```

---

## Flags/Options

The user can provide optional flags:

| Flag | Description |
|------|-------------|
| `--research-only` | Only run Phase 1, skip writing |
| `--from-research <file>` | Skip research, use existing JSON file |
| `--preview` | Generate but don't save files |

---

## Quality Checks

Before saving final output, verify:

- [ ] All three sections have content
- [ ] Top Stories: 3-5 items, each with 3 bullets
- [ ] Deals: 2-4 items with deal details
- [ ] In Brief: 4-8 quick items
- [ ] No duplicate stories across sections
- [ ] All numbers have units
- [ ] Headlines under 12 words
- [ ] Date is correctly formatted

---

## Error Handling

**If research finds < 5 total stories:**
- Expand search date range to 14 days
- Try additional search queries
- Inform user of limited news week

**If a source is unavailable:**
- Log the error
- Continue with other sources
- Note in research output

**If category is empty:**
- For Top Stories: Promote from Deals
- For Deals: Note "No major deals this week"
- For In Brief: Pull from Top Stories overflow

---

## Tools Required

- **WebSearch**: Primary news discovery
- **WebFetch** or **Firecrawl (MCP)**: Scrape specific sources
- **Read**: Load templates and style guide
- **Write**: Save output files

---

## Example Execution

```
User: /newsletter-tbj

Claude: I'll generate this week's Tanzania Business Journal newsletter.

**Phase 1: Research**
- Searching "Tanzania business news this week"...
- Checking Daily News Tanzania...
- Checking Business Insider Tanzania...
- Checking Disrupt Africa for startup news...
[continues research]

Found 12 relevant stories:
- 4 potential Top Stories
- 3 Deals/Investment
- 5 Brief items

Saving research to _output/research/2026-01-22-tbj-research.json

**Phase 2: Write**
- Loading style guide...
- Selecting top 3 stories...
- Writing headlines and bullets...
- Generating markdown...
- Generating HTML...

Newsletter generated for January 22, 2026

Output files:
- _output/research/2026-01-22-tbj-research.json
- _output/newsletters/2026-01-22-tbj.md
- _output/newsletters/2026-01-22-tbj.html

Top Stories:
1. Vodacom Tanzania Acquires Fintech Startup for $12M
2. Bank of Tanzania Announces Digital Currency Framework
3. Tanzania Ports Authority Reports Record Container Volume

Ready for review!
```
