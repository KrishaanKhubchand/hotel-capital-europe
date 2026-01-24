# 08: Fellowship Program

## Goal

Create a structured fellowship program to scale content production by recruiting and developing contributors.

## Success Criteria

- [ ] Fellowship documentation created in `_docs/fellowship/`
- [ ] Public fellowship page at `/fellowship`
- [ ] Application flow integrated with contribute page
- [ ] Onboarding process documented
- [ ] 2-3 active fellows within first quarter

## Current State

- No fellowship program exists
- `_docs/` folder is mostly empty
- Contribute page exists (needs branding fix)
- Outreach system can help recruit fellows
- Content pipeline ready to receive fellow contributions

## Implementation Tasks

### Task 1: Define Fellowship Types

| Type | Commitment | Output | Compensation |
|------|------------|--------|--------------|
| **Research Fellow** | 10 hrs/week | 2-3 research briefs/week | Unpaid + byline |
| **Writer Fellow** | 5 hrs/week | 1-2 articles/week | Unpaid + byline |
| **Sector Fellow** | 3 hrs/week | 2 articles/month | Unpaid + byline |

### Task 2: Create Fellowship Documentation

- [ ] Create `_docs/fellowship/README.md`:

```markdown
# Tanzania Business Journal Fellowship Program

## Overview

The TBJ Fellowship is a contributor program for aspiring business journalists and industry experts who want to build their portfolio while covering Tanzania's business landscape.

## What Fellows Get

- **Bylined Content**: All work published under your name
- **Editorial Support**: Feedback on every piece from our editorial team
- **Research Access**: Use of our research tools and source network
- **Professional Development**: Skills in business journalism
- **Networking**: Introductions to industry contacts
- **LinkedIn Recommendation**: Upon successful completion

## What TBJ Gets

- Quality content covering Tanzania business
- Diverse perspectives and sector expertise
- Fresh ideas and story leads
- Future potential hires

## Fellowship Types

### Research Fellow (10 hrs/week)
- Compile daily news briefs
- Fact-check articles
- Research for newsletter and special reports
- Maintain atlas entries
- Ideal for: Graduate students, early-career researchers

### Writer Fellow (5 hrs/week)
- Write 1-2 news articles per week
- Cover assigned beats (mining, fintech, etc.)
- Contribute to newsletter
- Ideal for: Journalism students, communications professionals

### Sector Fellow (3 hrs/week)
- Write 2 in-depth articles per month
- Provide expert commentary
- Review articles in your sector
- Ideal for: Industry professionals with deep expertise

## Duration

- Initial commitment: 3 months
- Renewal: Based on mutual agreement
- Exit: 2 weeks notice

## Application Process

1. Complete application at /contribute
2. Writing sample review (1 week)
3. Video interview (30 min)
4. 2-week trial period
5. Full fellowship offer
```

- [ ] Create `_docs/fellowship/APPLICATION.md`:

```markdown
# Fellowship Application Guide

## How to Apply

1. Visit tanzaniabusinessjournal.com/fellowship
2. Complete the application form
3. Submit a writing sample (500-1000 words on Tanzania business topic)

## What We Look For

### Required
- Strong writing in English
- Understanding of business/finance concepts
- Interest in Tanzania/East Africa
- Reliable internet access
- Commitment to accuracy

### Preferred
- Journalism or business education
- Experience writing for publication
- Sector expertise (finance, mining, agriculture, etc.)
- Based in Tanzania or East Africa
- Swahili fluency

## Writing Sample Topics

Choose one:
1. Analysis of a recent Tanzania business deal
2. Profile of a Tanzania company
3. Commentary on Tanzania economic policy
4. Sector overview (fintech, mining, etc.)

## Timeline

- Application review: 5-7 business days
- Interview scheduling: Within 1 week of approval
- Interview: 30 minutes via video call
- Trial period: 2 weeks
- Full offer: Within 1 week of trial completion
```

- [ ] Create `_docs/fellowship/ONBOARDING.md`:

```markdown
# Fellowship Onboarding Checklist

## Before First Day

- [ ] Accept offer and sign agreement
- [ ] Receive login credentials (if applicable)
- [ ] Join communication channel (Slack/Discord)
- [ ] Complete tax/payment forms (if compensated)

## Day 1

- [ ] Welcome call with editor (30 min)
- [ ] Review style guides
- [ ] Set up tools and access
- [ ] Meet the team (async introductions)
- [ ] Receive first assignment

## Week 1

- [ ] Complete first piece with editorial support
- [ ] Review feedback thoroughly
- [ ] Ask questions in team channel
- [ ] Shadow one editorial call
- [ ] Submit second piece

## Week 2

- [ ] Continue producing content
- [ ] Mid-trial check-in with editor
- [ ] Identify areas for improvement
- [ ] Start building source network

## Post-Trial

- [ ] Final review meeting
- [ ] Discuss ongoing cadence
- [ ] Set goals for first full month
- [ ] Plan beat coverage
```

- [ ] Create `_docs/fellowship/STYLE_TRAINING.md`:

```markdown
# TBJ Writing Style Training

## Core Principles

1. **Accuracy First**: Every fact must be verifiable
2. **Clarity Over Cleverness**: Simple, direct language
3. **Numbers Matter**: Always include data points
4. **Show Don't Tell**: Use examples, not adjectives

## Quick Style Rules

### Headlines
- Max 12 words
- Present tense
- Actor first ("NMB Bank Raises...", not "Rates Raised by NMB Bank")

### Numbers
- Use "$12M" not "twelve million dollars"
- Use "TZS 2.1T" not "TZS 2,100,000,000,000"
- Always include currency

### Sources
- Attribute all claims
- Link to source when available
- "according to" for official statements

### Banned Words
- "Groundbreaking", "Revolutionary", "Disrupting"
- "Incredible", "Amazing", "Exciting"
- "Game-changer", "Best-in-class"

## Article Structure

1. **Headline**: What happened
2. **Deck**: One sentence expansion
3. **Lede**: Who, what, when, where (50 words max)
4. **Context**: Why it matters
5. **Details**: The specifics
6. **Outlook**: What's next

## Before You Submit

- [ ] All facts verified
- [ ] Numbers have units
- [ ] No banned words
- [ ] Sources attributed
- [ ] Spellcheck run
```

### Task 3: Create Fellowship Page

- [ ] Create `app/fellowship/page.tsx`:

```tsx
export default function FellowshipPage() {
  return (
    <div>
      <header>
        <h1>TBJ Fellowship Program</h1>
        <p>Build your portfolio covering Tanzania's business landscape</p>
      </header>

      <section>
        <h2>What You Get</h2>
        <ul>
          <li>Bylined content on a growing publication</li>
          <li>Editorial mentorship</li>
          <li>Research tools and source access</li>
          <li>LinkedIn recommendation</li>
        </ul>
      </section>

      <section>
        <h2>Fellowship Types</h2>
        {/* Cards for Research, Writer, Sector fellows */}
      </section>

      <section>
        <h2>How to Apply</h2>
        <ol>
          <li>Complete the application form</li>
          <li>Submit a writing sample</li>
          <li>Video interview</li>
          <li>2-week trial</li>
        </ol>
        <a href="/contribute?type=fellowship">Apply Now</a>
      </section>

      <section>
        <h2>Current Fellows</h2>
        {/* Testimonials from active fellows (once you have them) */}
      </section>
    </div>
  )
}
```

### Task 4: Update Contribute Page for Fellowship

- [ ] Add fellowship application mode to contribute page
- [ ] Add fellowship type selection
- [ ] Add writing sample upload field
- [ ] Create separate submission flow for fellowship applications

### Task 5: Create Recruitment Pipeline

**Target Candidates:**

| Source | Target | Outreach Method |
|--------|--------|-----------------|
| Tanzanian universities | Business/journalism students | Career center postings |
| SOAS, LSE African Studies | Diaspora students | LinkedIn outreach |
| Local business associations | Industry experts | Direct outreach |
| Journalism schools | Journalism students | Career center postings |
| Existing contributors | Referrals | Email request |

**Recruitment Channels:**
- [ ] LinkedIn job posting
- [ ] University career center outreach
- [ ] Twitter/X announcement
- [ ] Newsletter announcement
- [ ] Contributor referral program

### Task 6: Create Fellow Agreement Template

- [ ] Create `_docs/fellowship/AGREEMENT.md`:

```markdown
# TBJ Fellowship Agreement

## Parties
This agreement is between Tanzania Business Journal ("TBJ") and [FELLOW NAME] ("Fellow").

## Term
Start date: [DATE]
Initial duration: 3 months
Renewal: By mutual agreement

## Expectations

### Fellow Agrees To:
- Produce [X] pieces per week/month
- Meet deadlines as assigned
- Maintain quality standards
- Respond to editorial feedback
- Maintain confidentiality

### TBJ Agrees To:
- Provide editorial feedback within 48 hours
- Publish work with proper attribution
- Provide LinkedIn recommendation upon completion
- Maintain open communication

## Intellectual Property
All content produced remains property of TBJ with perpetual license.
Fellow retains right to include in portfolio.

## Termination
Either party may terminate with 2 weeks written notice.

## Compensation
[Unpaid / Stipend details if applicable]

Signatures:
___________________ Date: ____
Fellow

___________________ Date: ____
TBJ Editor
```

### Task 7: Create Weekly Editorial Call Structure

**Weekly Fellowship Call (30 min):**
1. Story pitches (10 min)
2. Editorial feedback (10 min)
3. Q&A and development (10 min)

## Files to Create

| File | Purpose |
|------|---------|
| `_docs/fellowship/README.md` | Program overview |
| `_docs/fellowship/APPLICATION.md` | How to apply |
| `_docs/fellowship/ONBOARDING.md` | Onboarding checklist |
| `_docs/fellowship/STYLE_TRAINING.md` | Writing training |
| `_docs/fellowship/AGREEMENT.md` | Fellow agreement |
| `app/fellowship/page.tsx` | Public fellowship page |

## Files to Modify

| File | Changes |
|------|---------|
| `app/contribute/page.tsx` | Add fellowship application mode |
| Navigation | Add Fellowship link |

## Verification

1. **Docs**: All fellowship documentation in `_docs/fellowship/`
2. **Page**: /fellowship page renders correctly
3. **Application**: Fellowship application flow works
4. **Pipeline**: Recruitment channels identified
5. **Onboarding**: Process tested with first applicant

## Dependencies

- 00-contribute-page-fix.md (contribute page must be fixed first)

## Estimated Effort

4-5 hours

## Recruitment Timeline

| Week | Activity |
|------|----------|
| 1 | Create docs and page |
| 2 | Post to recruitment channels |
| 3-4 | Review applications |
| 5 | Conduct interviews |
| 6-7 | Run trials |
| 8 | Full fellowship offers |
