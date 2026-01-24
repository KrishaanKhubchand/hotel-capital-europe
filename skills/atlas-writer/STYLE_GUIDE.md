# Atlas Writer Style Guide

## Voice & Tone

- **Authoritative:** Position TBJ as the definitive reference for Tanzania business
- **Factual:** Lead with verified data and statistics
- **Accessible:** Clear language for both local and international audiences
- **Neutral:** Present information objectively without advocacy

## Formatting Standards

### Headlines

- Use sentence case for section headers (H2, H3)
- Include "Tanzania" in title only where natural and SEO-beneficial
- Keep titles under 100 characters

### Numbers & Data

- Always include units: $12M, TZS 4.5 trillion, 23% YoY
- Use "+" for approximate figures: "5,000+ employees"
- Use "~" for estimates: "~$2 billion market"
- Spell out numbers one through nine, use numerals for 10+
- Use fiscal year notation: "FY 2025"

### Currency

- Default to USD for international comparisons
- Include TZS for domestic figures
- Format: $10 million, TZS 2.5 trillion

### Dates

- Use format: January 2026, Q1 2026, FY 2025
- For frontmatter: YYYY-MM-DD

### Lists

Bullet points for:
- Key facts and figures
- Services/products
- Stakeholders

Tables for:
- Comparative data (market share, production)
- Key players with metrics
- Timeline of events

## Content Structure

### Overview Section

Always start with bullet-point overview containing:
- **Founded/Established:** Year (and predecessor if relevant)
- **Headquarters:** City, Tanzania
- **Key Metric:** Market cap, assets, or relevant size indicator
- **Employees/Staff:** Number with "+"
- **Geographic Reach:** Branches, regions, countries

### Body Sections

- Use H2 (##) for main sections
- Use H3 (###) for subsections only when needed
- Keep paragraphs short (2-4 sentences)
- Lead with the most important information

### Why It Matters Section

Mandatory closing section that answers:
- Why should readers care about this entity?
- What is its significance to Tanzania's economy?
- How does it affect business decisions?

## MDX Considerations

### Characters to Avoid/Escape

- `<` in comparisons: Use "Under 5%" instead of "<5%"
- `>` in comparisons: Use "Over 10M" instead of ">10M"
- Curly braces `{}`: Avoid or escape
- JSX-like syntax: Don't start lines with component-looking text

### Safe Patterns

```markdown
✅ Under 5% NPL ratio
✅ Over $100 million in assets
✅ 10,000+ agents nationwide
✅ ~22% return on equity

❌ <5% NPL ratio
❌ >$100M in assets
❌ <Company> structure
```

## Linking Strategy

### Internal Links

- Link to related atlas entries using `relatedSlugs` in frontmatter
- Reference category pages: `/category/fintech`
- Reference specific articles when relevant

### External Links

- Link to primary sources for data
- Official company/institution websites
- Regulatory documents and reports

## SEO Optimization

### Title Optimization

Target search queries like:
- "[Company] Tanzania"
- "Tanzania [sector] companies"
- "What is [term] Tanzania"

### Summary/Meta Description

- 150-300 characters
- Include primary keyword naturally
- Communicate value proposition
- Action-oriented when possible

### Content Keywords

Naturally incorporate:
- Entity name variations
- Industry terminology
- Geographic qualifiers (Tanzania, East Africa, Dar es Salaam)
- Related concepts

## Quality Checklist

Before publishing any atlas entry:

- [ ] Title under 100 characters
- [ ] Summary under 300 characters
- [ ] Type correctly specified (company/institution/sector/term)
- [ ] Category assigned if applicable
- [ ] lastUpdated is today's date
- [ ] All required sections present for entry type
- [ ] Numbers include units
- [ ] "Why It Matters" section included
- [ ] No `<` or `>` characters in body
- [ ] Related slugs use correct format
- [ ] Content is factual and verifiable

## Examples

### Good Overview

```markdown
## Overview

- **Founded:** 1997 (privatized from National Bank of Commerce)
- **Headquarters:** Dar es Salaam, Tanzania
- **Market Cap:** TZS 4.5 trillion (January 2026)
- **Employees:** 3,500+
- **Branches:** 230+ nationwide
```

### Good Key Players Table

```markdown
| Company | Mine | Annual Output |
|---------|------|---------------|
| Barrick Gold | Geita, North Mara | ~500,000 oz |
| Twiga Minerals | Bulyanhulu | ~400,000 oz |
| Shanta Gold | New Luika | ~80,000 oz |
```

### Good Why It Matters

```markdown
## Why It Matters

NMB plays a critical role in Tanzania's financial inclusion agenda. With over 10,000 agency banking points and growing mobile banking adoption, the bank extends formal financial services to rural and underserved communities where traditional branch banking is not viable.
```
