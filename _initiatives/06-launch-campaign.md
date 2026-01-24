# 06: Launch Campaign & Social Media

## Goal

Execute a multi-phase launch campaign that builds audience, establishes credibility, and drives newsletter signups through social media and content marketing.

## Success Criteria

- [ ] Social accounts created (LinkedIn, X/Twitter)
- [ ] Pre-launch teaser content published
- [ ] Launch week executed with daily activities
- [ ] 500 newsletter subscribers in week 1
- [ ] Ongoing social posting cadence established

## Current State

- No social media accounts set up
- No social sharing on articles
- No launch campaign materials
- Newsletter signup exists but not connected to distribution
- Strong content pipeline (deals, newsletter) ready

## Implementation Tasks

### Phase 1: Pre-Launch (2-3 weeks before launch)

#### Task 1.1: Create Social Accounts
- [ ] Create LinkedIn Page: "Tanzania Business Journal"
  - Logo, banner, about section
  - Add website link
- [ ] Create X/Twitter: @TanzaniaBizJrnl (or similar available handle)
  - Profile photo, header
  - Bio: "Tanzania's weekly business intelligence. Deals, policy, markets."
- [ ] Optional: Create WhatsApp Channel for newsletter distribution

#### Task 1.2: Build "Coming Soon" Landing Page
- [ ] Create `app/launch/page.tsx`:

```tsx
export default function LaunchPage() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="max-w-md text-center">
        <h1>Tanzania Business Journal</h1>
        <p>Weekly business intelligence for East Africa</p>
        <p>Launching [DATE]</p>

        {/* Email capture form */}
        <form action="https://buttondown.email/api/emails/embed-subscribe/tbj">
          <input type="email" name="email" placeholder="Enter your email" />
          <button>Get Early Access</button>
        </form>

        <p>Join 100+ professionals on the waitlist</p>
      </div>
    </div>
  )
}
```

#### Task 1.3: Create Teaser Content
- [ ] Write "5 Deals That Shaped Tanzania's 2025" thread for X
- [ ] Write "The State of Tanzania Fintech" LinkedIn article
- [ ] Write founder's letter LinkedIn post ("Why we're launching TBJ")
- [ ] Prepare 3-5 preview newsletter content pieces

#### Task 1.4: Influencer Seeding
- [ ] Create list of 20-30 targets:
  - Tanzania-focused journalists
  - Africa tech/business Twitter accounts
  - Local business community leaders
  - Diaspora influencers
- [ ] Send personalized preview emails
- [ ] Request feedback and testimonials

### Phase 2: Launch Week

#### Task 2.1: Launch Week Schedule

| Day | Platform | Activity | Content |
|-----|----------|----------|---------|
| Monday | Email | First newsletter drops | Full newsletter |
| Monday | LinkedIn | Launch announcement | Founder's letter + subscribe CTA |
| Monday | X | Launch announcement | Thread: What is TBJ? |
| Tuesday | X | "What We Cover" thread | 7-tweet thread on categories |
| Tuesday | LinkedIn | First deal card | Visual of top deal from newsletter |
| Wednesday | LinkedIn Live | Founder Q&A (optional) | 15-min live session |
| Wednesday | X | Market data thread | Key numbers from newsletter |
| Thursday | LinkedIn | First deal card | Second deal graphic |
| Thursday | X | Engage with responses | Reply, RT, thank subscribers |
| Friday | All | "Week One Stats" post | Subscriber count, top article |

#### Task 2.2: Launch Day Checklist
- [ ] Newsletter sent via Buttondown
- [ ] LinkedIn announcement posted
- [ ] X thread posted
- [ ] Email to waitlist with newsletter link
- [ ] Personal shares from founder's account
- [ ] Monitor engagement, respond to comments

### Phase 3: Ongoing Social Strategy

#### Task 3.1: Content Templates
- [ ] Create `skills/social-media/SKILL.md`
- [ ] Create templates:
  - `templates/linkedin-deal-card.md` - Deal announcement graphic
  - `templates/twitter-thread.md` - Multi-tweet threads
  - `templates/data-snapshot.md` - Weekly data visualization

#### Task 3.2: Deal Card Template

```markdown
# LinkedIn Deal Card

## Format
- Company logo + deal amount prominent
- 3 key bullet points
- TBJ branding at bottom
- CTA: "Read more on Tanzania Business Journal"

## Canva/Figma Template
- 1200x1200px square
- Background: #faf9f7 (warm beige)
- Headline: Crimson Text Bold
- Body: Inter Regular
- Accent: #0d6e6e (deep teal)
```

#### Task 3.3: Posting Cadence

| Platform | Frequency | Best Times (EAT) |
|----------|-----------|------------------|
| LinkedIn | 3-5x/week | Tu/We/Th 8-9am, 12-1pm |
| X/Twitter | 5-10x/week | 7am, 12pm, 6pm daily |
| WhatsApp | 1x/week | Friday evening |

#### Task 3.4: Content Repurposing Flow

```
Newsletter Published
        ↓
    ┌───┴───┐
    ↓       ↓
X Thread   LinkedIn Post
(Top 3     (Week summary
stories)   + deal card)
    ↓       ↓
Quote      Data
Graphics   Snapshot
```

### Task 4: Key Messages

**Primary Messages:**
- "The only weekly dedicated to Tanzania business"
- "Free, fact-focused, no hype"
- "Join 500+ business leaders" (update number weekly)

**Proof Points:**
- "Covering $X billion in deals"
- "X articles published this month"
- "Trusted by [company names]" (once you have notable subscribers)

### Task 5: Low-Budget, High-Impact Tactics

| Tactic | Cost | Expected Impact |
|--------|------|-----------------|
| Founder personal LinkedIn | $0 | 500+ impressions/post |
| X/Twitter threads | $0 | Viral potential, journalist pickup |
| WhatsApp broadcast list | $0 | 80%+ open rate |
| Guest posts on TechCabal, Disrupt Africa | $0 | Backlinks + credibility |
| Press release to business desks | $0 | Media coverage |
| LinkedIn Newsletter feature | $0 | 10x reach vs regular posts |
| Cross-promotion with other newsletters | $0 | Shared audience growth |

### Task 6: Metrics & Tracking

Create `_output/state/marketing.json`:
```json
{
  "subscribers": {
    "total": 0,
    "weeklyGrowth": []
  },
  "social": {
    "linkedin": {
      "followers": 0,
      "impressions": 0
    },
    "twitter": {
      "followers": 0,
      "impressions": 0
    }
  },
  "launches": [
    {
      "date": "2026-02-03",
      "subscribersAtLaunch": 150,
      "weekOneSubscribers": 500
    }
  ]
}
```

## Files to Create

| File | Purpose |
|------|---------|
| `app/launch/page.tsx` | Coming soon page |
| `skills/social-media/SKILL.md` | Social content skill |
| `skills/social-media/templates/linkedin-deal-card.md` | Deal graphic template |
| `skills/social-media/templates/twitter-thread.md` | Thread template |
| `skills/social-media/templates/data-snapshot.md` | Data viz template |
| `_output/state/marketing.json` | Metrics tracking |

## Files to Modify

| File | Changes |
|------|---------|
| `app/article/[slug]/page.tsx` | Add social share buttons |
| `components/homepage-client.tsx` | Subscriber count display |

## Verification

1. **Accounts**: LinkedIn and X accounts created, branded
2. **Landing**: /launch page capturing emails
3. **Teaser**: Pre-launch content published
4. **Launch**: Week 1 activities executed
5. **Metrics**: 500+ subscribers achieved
6. **Cadence**: Ongoing posts scheduled/published

## Dependencies

- 02-newsletter-setup.md (newsletter must be working for launch)

## Estimated Effort

6-8 hours (excluding ongoing posting)

## Launch Timeline

| Week | Phase | Activities |
|------|-------|------------|
| -3 | Pre-launch | Create accounts, landing page |
| -2 | Pre-launch | Teaser content, influencer seeding |
| -1 | Pre-launch | Final prep, waitlist emails |
| 0 | Launch | Launch week activities |
| 1+ | Growth | Ongoing social + content |
