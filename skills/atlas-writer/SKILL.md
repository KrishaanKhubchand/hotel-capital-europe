# Atlas Writer Skill

Generate SEO-optimized atlas entries for the Tanzania Business Atlas.

## Trigger

- `/atlas-writer` or "write atlas entry"
- "create atlas entry for [entity]"
- "add [company/institution/sector/term] to atlas"

## What It Does

1. Researches the target entity using web search and available sources
2. Determines the appropriate entry type (company, institution, sector, term)
3. Writes comprehensive content following the style guide
4. Generates properly formatted MDX file with correct frontmatter
5. Outputs to `content/atlas/{type}/{slug}.mdx`

## Entry Types

| Type | Description | Example |
|------|-------------|---------|
| company | Private companies operating in Tanzania | NMB Bank, Vodacom Tanzania |
| institution | Government bodies, regulators, NGOs | Bank of Tanzania, TRA |
| sector | Industry overviews and analysis | Gold Mining, Mobile Money |
| term | Business terminology and concepts | Ujamaa, EAC Common Market |

## Usage

```
/atlas-writer NMB Bank
/atlas-writer --type=sector "Tourism Industry"
/atlas-writer --type=term "Special Economic Zone"
```

## Workflow

1. **Research Phase**
   - Search for recent news and information
   - Gather key facts, figures, and context
   - Identify related atlas entries and articles

2. **Writing Phase**
   - Follow style guide structure for entry type
   - Include all required sections
   - Add relevant statistics and data points

3. **Output Phase**
   - Generate MDX with proper frontmatter
   - Save to correct directory based on type
   - Validate against Velite schema

## Output Location

```
content/atlas/
├── companies/{slug}.mdx
├── institutions/{slug}.mdx
├── sectors/{slug}.mdx
└── terms/{slug}.mdx
```

## Frontmatter Schema

```yaml
title: "Entry Title"
type: company|institution|sector|term
summary: "One-sentence description (max 300 chars)"
category: deals|mining|fintech|infrastructure|agriculture|regulation|tourism|energy|manufacturing
lastUpdated: YYYY-MM-DD
relatedSlugs:
  - companies/related-company
  - terms/related-term
image: /images/atlas/slug.jpg  # Optional
imageAlt: "Image description"   # Optional
```

## Required Sections by Type

### Company
1. Overview (bullet points: founded, HQ, market cap, employees)
2. Ownership Structure
3. Services/Products
4. Recent Developments
5. Key Metrics
6. Leadership
7. Why It Matters

### Institution
1. Overview (bullet points: established, HQ, mandate)
2. Core Functions
3. Regulatory Framework
4. Recent Policy/Actions
5. Key Statistics
6. Organizational Structure
7. Why It Matters

### Sector
1. Industry Overview (bullet points: size, output, contribution to GDP)
2. Major Regions/Segments
3. Key Players (table format)
4. Regulatory Framework
5. Recent Developments
6. Investment Considerations
7. Economic Impact
8. Why It Matters

### Term
1. Definition/Origins
2. Historical Context
3. Key Components/Tenets
4. Implementation/Application
5. Legacy/Current Relevance
6. Why It Matters

## Style Requirements

- Direct, fact-focused writing
- Include specific numbers with units ($12M, TZS 2.1T, 23% YoY)
- Use bullet points for scannable information
- Tables for comparative data
- "Why It Matters" section is mandatory
- No speculation or unverified claims
- Avoid MDX JSX syntax pitfalls (escape `<` characters)

## SEO Considerations

- Title should include "Tanzania" where natural
- Summary optimized for meta description
- Include target keywords naturally in content
- Link to related articles and atlas entries
- Structured data automatically added for companies/institutions

## Dependencies

- WebSearch for research
- Firecrawl for source scraping (optional)
- Velite for content validation
