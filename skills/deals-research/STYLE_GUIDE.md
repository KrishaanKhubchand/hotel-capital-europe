# Deals Research Style Guide

Guidelines for identifying, categorizing, and extracting deal information.

---

## Deal Types

### 1. Fundraising Rounds

**Criteria:**
- Company raises capital from investors
- Round type specified (seed, Series A/B/C, etc.)
- Amount may be disclosed or undisclosed

**Key data to extract:**
- Company name and description
- Round type and amount
- Lead investor(s) and participating investors
- Pre/post-money valuation (if available)
- Previous funding history
- Use of funds

**Example headlines:**
- "Tanzanian Fintech Tala Raises $18M Series C"
- "DawaPlus Closes $1.2M Seed Round for Health Tech"
- "Dar-Based AgriTech Secures Undisclosed Seed Funding"

---

### 2. Acquisitions & Mergers

**Criteria:**
- One company acquires another
- Merger of two entities
- Asset purchase

**Key data to extract:**
- Acquirer and target company
- Deal value (if disclosed)
- Strategic rationale
- Regulatory approvals required
- Timeline and closing conditions

**Example headlines:**
- "Equity Bank Tanzania Acquires Fintech TaraJibu for $40M"
- "Vodacom Tanzania Buys Digital Payments Startup"
- "NMB Bank Merges with Community Bank"

---

### 3. Strategic Partnerships

**Criteria:**
- Named partners on both sides
- Defined scope of collaboration
- Not just a vendor/customer relationship

**Key data to extract:**
- Partner companies
- Partnership scope and objectives
- Financial terms (if disclosed)
- Duration and geography
- Exclusivity terms

**Example headlines:**
- "Twiga Foods Partners with Tanzania Ports Authority"
- "M-Pesa and CRDB Launch Joint SME Lending Program"

---

### 4. Joint Ventures

**Criteria:**
- New entity formed by two+ parties
- Shared ownership/governance
- Specific business purpose

**Key data to extract:**
- JV partners and ownership structure
- Capital contribution
- Business scope
- Management structure
- Geographic focus

**Example headlines:**
- "Dangote and TPA Form $200M Cement JV"
- "Kenya Airways and Precision Air Launch Cargo Venture"

---

### 5. IPOs & Listings

**Criteria:**
- Company listing on stock exchange
- Secondary offering
- Private-to-public conversion

**Key data to extract:**
- Company and exchange
- Offer size and price range
- Use of proceeds
- Timeline
- Underwriters

**Example headlines:**
- "TBL Group Plans Dar es Salaam Stock Exchange IPO"
- "Airtel Tanzania Files for Secondary Listing"

---

### 6. Grants & Development Funding

**Criteria:**
- Non-dilutive funding > $1M
- Government or DFI investment
- Impact-focused capital

**Key data to extract:**
- Recipient organization
- Funder and program
- Amount and terms
- Project scope
- Expected outcomes

**Example headlines:**
- "USAID Awards $5M Grant to Tanzania AgriTech Program"
- "World Bank Funds $50M Rural Connectivity Initiative"

---

## Geographic Scope

### Primary Focus: Tanzania
- Dar es Salaam headquarters
- Tanzania operations
- Tanzania-specific impact

### Secondary: East Africa with Tanzania Nexus
- Regional deals with Tanzania expansion
- EAC-wide partnerships involving Tanzania
- Cross-border deals where Tanzania is material

### Exclude
- Kenya-only deals (unless expanding to TZ)
- Uganda/Rwanda without Tanzania component
- South Africa or Nigeria without EAC relevance

---

## Sector Classification

| Sector | Keywords |
|--------|----------|
| `fintech` | payments, lending, banking, insurance, mobile money |
| `agritech` | farming, agriculture, supply chain, inputs |
| `healthtech` | healthcare, pharma, diagnostics, telemedicine |
| `logistics` | transport, delivery, warehousing, ports |
| `energy` | solar, power, utilities, oil & gas |
| `manufacturing` | factory, production, processing |
| `infrastructure` | construction, real estate, development |
| `edtech` | education, training, e-learning |
| `other` | tourism, media, retail, services |

---

## Data Quality Standards

### Required Fields
- [ ] Company name (exact, not abbreviated)
- [ ] Deal type (from approved list)
- [ ] Source URL (must be live)
- [ ] Date published (ISO format)

### Strongly Preferred
- [ ] Deal amount in USD
- [ ] At least one investor name
- [ ] Brief company description
- [ ] Use of funds

### Nice to Have
- [ ] Previous funding history
- [ ] Valuation metrics
- [ ] Founder quotes
- [ ] Strategic context

---

## Scoring Rubric

| Factor | Points | Notes |
|--------|--------|-------|
| **Deal Size** | | |
| > $10M | +3 | Major deal |
| $1M - $10M | +2 | Significant |
| < $1M or undisclosed | +1 | Still newsworthy |
| **Source Quality** | | |
| Named investors | +2 | Adds credibility |
| Multiple sources confirm | +2 | Reduces risk |
| Exclusive/first report | +3 | Breaking news |
| **Geographic Relevance** | | |
| Tanzania HQ | +2 | Core coverage |
| Tanzania expansion | +1 | Regional interest |
| **Timing** | | |
| Last 24 hours | +2 | Fresh news |
| Last 48 hours | +1 | Recent |
| > 48 hours | +0 | Standard |

**Score Thresholds:**
- 10+ : High priority, likely Top Story
- 6-9 : Standard coverage
- 3-5 : Brief mention or skip
- < 3 : Likely skip unless slow news cycle

---

## Deduplication Rules

### Exact Match
Two deals are duplicates if:
- Same company name (normalized)
- Same deal type
- Same approximate amount (±10%)

### Fuzzy Match (7-day window)
Flag for review if:
- Same company
- Related deal type (e.g., "seed" and "pre-seed")
- Within 7 days of each other

### Override
Force include if:
- Different funding round (A vs B)
- Different acquirer
- Different partner

---

## Common Pitfalls

### False Positives
- **Product launches** without funding
- **Expansion plans** without investment
- **MoU signings** without binding terms
- **Awards/recognition** without capital

### Data Quality Issues
- **Converted currencies**: Always convert to USD
- **Old news republished**: Check original date
- **Rumor vs confirmation**: Need official source
- **Aggregator duplication**: Same story, different sites

### Edge Cases
- **Bridge rounds**: Include as fundraising
- **Convertible notes**: Include with caveats
- **Token raises**: Include if company is TZ-based
- **Grant renewals**: Include only if material
