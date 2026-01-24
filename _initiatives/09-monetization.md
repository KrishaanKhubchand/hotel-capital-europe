# 09: Monetization Experimentation

## Goal

Build a systematic approach to testing revenue models with clear experiments, tracking, and iteration cycles.

## Success Criteria

- [ ] Monetization tracking in `_output/state/monetization.json`
- [ ] First experiment (newsletter sponsorship) launched
- [ ] Sponsor inquiry page at `/advertise`
- [ ] Media kit created
- [ ] Revenue generated within 3 months

## Current State

- No revenue infrastructure
- `isPremium` field exists in article schema (unused)
- Reports page exists for premium content (no paywall)
- No payment integration
- Growing audience provides sponsorship opportunity

## Revenue Model Options

| Model | Description | Effort | Revenue Potential |
|-------|-------------|--------|-------------------|
| Newsletter Sponsorship | Single sponsor per issue | Low | $500-2000/issue |
| Premium Reports | Gated sector analyses | Medium | $50-100/report |
| Events Sponsorship | Sponsor branding at events | Medium | $500-2000/event |
| Premium Subscription | Monthly access to exclusive content | High | $10-20/mo/user |
| Consulting | Custom research for companies | Low | $2000-10000/project |

## Implementation Tasks

### Task 1: Create Monetization State File

- [ ] Create `_output/state/monetization.json`:

```json
{
  "experiments": [],
  "monthlyRevenue": [],
  "sponsors": {
    "prospects": [],
    "active": [],
    "rates": {
      "newsletter_primary": 500,
      "newsletter_secondary": 250,
      "website_banner": 300,
      "event_sponsor": 1000
    }
  }
}
```

### Task 2: Create Sponsor Database

- [ ] Create `_output/state/sponsors.json`:

```json
{
  "lastUpdated": "2026-01-24T10:00:00Z",
  "prospects": [
    {
      "id": "sponsor-001",
      "company": "NMB Bank",
      "contact": "marketing@nmbbank.co.tz",
      "contactName": "John Doe",
      "status": "prospect",
      "lastContacted": null,
      "notes": "Large ad budget, targets business professionals",
      "interestedIn": ["newsletter"],
      "budget": null
    }
  ],
  "active": [],
  "history": []
}
```

### Task 3: Create Advertise Page

- [ ] Create `app/advertise/page.tsx`:

```tsx
export default function AdvertisePage() {
  return (
    <div>
      <header>
        <h1>Advertise with TBJ</h1>
        <p>Reach Tanzania's business decision-makers</p>
      </header>

      <section>
        <h2>Our Audience</h2>
        <div className="stats">
          <div>
            <span>X,XXX</span>
            <span>Newsletter Subscribers</span>
          </div>
          <div>
            <span>XX%</span>
            <span>Open Rate</span>
          </div>
          <div>
            <span>X,XXX</span>
            <span>Monthly Visitors</span>
          </div>
        </div>
      </section>

      <section>
        <h2>Advertising Options</h2>

        <div className="option">
          <h3>Newsletter Sponsorship</h3>
          <p>Primary placement in our weekly newsletter</p>
          <ul>
            <li>Logo + 50-word message</li>
            <li>Delivered to all subscribers</li>
            <li>XX% average open rate</li>
          </ul>
          <p>Starting at $500/issue</p>
        </div>

        <div className="option">
          <h3>Website Banner</h3>
          <p>Prominent placement on all article pages</p>
          <p>Starting at $300/month</p>
        </div>

        <div className="option">
          <h3>Event Sponsorship</h3>
          <p>Branding at our webinars and roundtables</p>
          <p>Starting at $1,000/event</p>
        </div>
      </section>

      <section>
        <h2>Get in Touch</h2>
        <form>
          <input type="text" placeholder="Company name" required />
          <input type="text" placeholder="Contact name" required />
          <input type="email" placeholder="Email" required />
          <select>
            <option>Newsletter Sponsorship</option>
            <option>Website Banner</option>
            <option>Event Sponsorship</option>
            <option>Other</option>
          </select>
          <textarea placeholder="Tell us about your goals"></textarea>
          <button type="submit">Request Media Kit</button>
        </form>
      </section>
    </div>
  )
}
```

### Task 4: Create Media Kit

- [ ] Create `_docs/media-kit.md`:

```markdown
# Tanzania Business Journal Media Kit

## About TBJ

Tanzania Business Journal is the weekly publication for Tanzania's business community. We cover deals, policy, and market developments across East Africa.

## Audience

| Metric | Value |
|--------|-------|
| Newsletter Subscribers | X,XXX |
| Weekly Open Rate | XX% |
| Monthly Website Visitors | X,XXX |
| Social Followers | X,XXX |

### Demographics

- **Executives & Directors**: 35%
- **Managers & Professionals**: 40%
- **Analysts & Associates**: 25%

### Industries

- Financial Services: 30%
- Mining & Resources: 15%
- Technology: 20%
- Professional Services: 15%
- Other: 20%

### Geography

- Tanzania: 60%
- East Africa (Kenya, Uganda, Rwanda): 20%
- International (diaspora, investors): 20%

## Advertising Options

### Newsletter Sponsorship

**Primary Sponsor**: $500/issue
- Logo in header
- 50-word message
- Call-to-action link
- Exclusive category placement

**Secondary Sponsor**: $250/issue
- Logo in footer
- 25-word message
- Link to website

### Website Advertising

**Header Banner**: $300/month
- 728x90 banner
- All article pages
- ~X,XXX monthly impressions

**Sidebar Ad**: $200/month
- 300x250 display
- Homepage and article pages

### Event Sponsorship

**Webinar Sponsor**: $1,000/event
- Logo on all materials
- 60-second intro slot
- Mention in event promo

**Market Brief Sponsor**: $500/event
- Logo on materials
- Brief acknowledgment

## Contact

Email: advertising@tanzaniabusinessjournal.com

## Booking

- Newsletter: Book 2 weeks in advance
- Website: Month-to-month or quarterly
- Events: 4 weeks in advance
```

### Experiment 1: Newsletter Sponsorship

**Timeline: 4 weeks**

**Week 1: Preparation**
- [ ] Create media kit
- [ ] Build /advertise page
- [ ] Create sponsor prospect list (20 companies)
- [ ] Write outreach email template

**Week 2: Outreach**
- [ ] Send outreach to 20 prospects
- [ ] Track responses in sponsors.json

**Week 3: Follow-up & Close**
- [ ] Follow up with interested parties
- [ ] Negotiate and close deals
- [ ] Prepare sponsored content

**Week 4: Execute & Review**
- [ ] Run first sponsored newsletter
- [ ] Track performance
- [ ] Get sponsor feedback
- [ ] Document learnings

**Outreach Template:**

```markdown
Subject: Reach Tanzania's business leaders with TBJ

Hi [NAME],

I'm reaching out from Tanzania Business Journal, a new weekly publication covering deals, policy, and business developments across Tanzania.

Our audience includes [X,XXX] business professionals, investors, and executives who rely on us for market intelligence.

We're opening up sponsorship opportunities and thought [COMPANY] would be a great fit given your focus on [AREA].

Options start at $500 for a newsletter sponsorship (logo + message to all subscribers) or $300/month for website placement.

Would you be open to a quick call to discuss?

Best,
[NAME]
Tanzania Business Journal
```

### Experiment 2: Premium Reports

**Timeline: 8 weeks**

**Week 1-2: Create First Report**
- [ ] Choose topic: "Tanzania Mining Sector 2026"
- [ ] Research and write (10-15 pages)
- [ ] Design PDF

**Week 3: Set Up Payment**
- [ ] Integrate Stripe
- [ ] Create checkout flow
- [ ] Add paywall to report page

**Week 4: Launch**
- [ ] Announce in newsletter
- [ ] Promote on social
- [ ] Track sales

**Week 5-8: Iterate**
- [ ] Analyze results
- [ ] A/B test pricing ($29 vs $49 vs $99)
- [ ] Gather feedback
- [ ] Plan second report

### Experiment 3: Premium Subscription

**Timeline: 12 weeks**

**Month 1: Define Tier**
- [ ] Decide what's gated vs free
- [ ] Create premium content plan
- [ ] Design subscription page

**Month 2: Build Flow**
- [ ] Stripe subscription integration
- [ ] Premium content gating
- [ ] Account management

**Month 3: Launch**
- [ ] Charter member discount (50% off first 100)
- [ ] Newsletter announcement
- [ ] Track conversions

### Task 5: Create Experimentation Workflow

**Monthly Review Cycle:**

```
Week 1: Analyze
├── Review previous month's experiments
├── Calculate revenue and conversion rates
├── Document learnings
└── Update monetization.json

Week 2: Plan
├── Choose next experiment
├── Define hypothesis
├── Set success criteria
└── Prepare assets

Week 3-4: Execute
├── Launch experiment
├── Track daily
├── Iterate based on feedback
└── Document results
```

### Task 6: Create Tracking Dashboard

**Metrics to Track:**

```json
{
  "experiments": [
    {
      "id": "exp-001",
      "model": "newsletter_sponsorship",
      "startDate": "2026-02-01",
      "endDate": "2026-02-28",
      "hypothesis": "Sponsors will pay $500/issue for Tanzania business audience",
      "metrics": {
        "outreachSent": 20,
        "responses": 8,
        "meetings": 5,
        "converted": 3,
        "revenue": 1500
      },
      "learnings": "Banks responded well, tech companies less interested",
      "nextAction": "Focus outreach on financial services"
    }
  ]
}
```

## Files to Create

| File | Purpose |
|------|---------|
| `app/advertise/page.tsx` | Sponsor inquiry page |
| `app/api/sponsor-inquiry/route.ts` | Handle inquiries |
| `_output/state/monetization.json` | Experiment tracking |
| `_output/state/sponsors.json` | Sponsor database |
| `_docs/media-kit.md` | Sales document |

## Files to Modify

| File | Changes |
|------|---------|
| Navigation | Add Advertise link |
| `app/reports/page.tsx` | Add paywall (for premium reports) |

## Revenue Targets

| Month | Sponsorship | Reports | Premium | Total |
|-------|-------------|---------|---------|-------|
| 1 | $0 | $0 | $0 | $0 |
| 2 | $500 | $0 | $0 | $500 |
| 3 | $1,000 | $500 | $0 | $1,500 |
| 6 | $2,000 | $1,500 | $250 | $3,750 |
| 12 | $4,000 | $3,000 | $1,000 | $8,000 |

## Verification

1. **Infrastructure**: monetization.json and sponsors.json created
2. **Page**: /advertise page live
3. **Media Kit**: Document ready to share
4. **Outreach**: First sponsor campaign sent
5. **Revenue**: First payment received

## Dependencies

- 02-newsletter-setup.md (newsletter must be working)
- 06-launch-campaign.md (audience needed for sponsors)

## Estimated Effort

6-8 hours (excluding ongoing outreach)

## Sponsor Prospect Categories

| Category | Examples | Fit |
|----------|----------|-----|
| Banks | NMB, CRDB, Equity | Excellent |
| Telcos | Vodacom, Airtel, Tigo | Excellent |
| Insurance | Jubilee, Britam | Good |
| Law Firms | Bowmans, ALN | Good |
| Consulting | Deloitte, PwC, EY | Good |
| PE/VC | Sahara Ventures, DOB Equity | Medium |
| Mining | Barrick, Twiga | Medium |
