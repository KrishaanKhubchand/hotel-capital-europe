# 07: Events Pipeline

## Goal

Build an events infrastructure including a launch webinar, monthly briefings, and an events page on the website.

## Success Criteria

- [ ] Events page created on website
- [ ] Launch event "Tanzania Business Outlook 2026" planned
- [ ] Registration flow working via Luma
- [ ] Monthly "TBJ Market Brief" series established
- [ ] Speaker pipeline and scheduling system in place

## Current State

- No events infrastructure
- No events page on website
- No event content type in Velite
- Have contact emails and contributor outreach system (from other initiatives)

## Implementation Tasks

### Task 1: Create Events Directory Structure
- [ ] Create `content/events/` directory
- [ ] Add events collection to Velite

### Task 2: Add Events Collection to Velite
- [ ] Update `velite.config.ts`:

```typescript
const events = defineCollection({
  name: 'Event',
  pattern: 'events/*.mdx',
  schema: s.object({
    slug: s.slug('events'),
    title: s.string().max(100),
    type: s.enum(['webinar', 'roundtable', 'summit', 'workshop']),
    date: s.isodate(),
    time: s.string(), // "9:00 AM - 10:00 AM EAT"
    location: s.enum(['virtual', 'hybrid', 'in-person']),
    venue: s.string().optional(), // For in-person events
    registrationUrl: s.string().url(),
    capacity: s.number().optional(),
    price: s.string().optional(), // "Free" or "$25"
    speakers: s.array(s.object({
      name: s.string(),
      title: s.string(),
      company: s.string(),
      image: s.string().optional(),
    })),
    summary: s.string().max(500),
    status: s.enum(['upcoming', 'live', 'past', 'cancelled']),
    recordingUrl: s.string().url().optional(),
    body: s.mdx(),
  })
})
```

### Task 3: Create Events Page
- [ ] Create `app/events/page.tsx`:

```tsx
import { events } from '@/.velite'

export default function EventsPage() {
  const upcoming = events.filter(e => e.status === 'upcoming')
  const past = events.filter(e => e.status === 'past')

  return (
    <div>
      <h1>Events</h1>
      <p>Join Tanzania Business Journal for webinars, roundtables, and networking</p>

      <section>
        <h2>Upcoming Events</h2>
        {upcoming.map(event => (
          <EventCard key={event.slug} event={event} />
        ))}
      </section>

      <section>
        <h2>Past Events</h2>
        {past.map(event => (
          <EventCard key={event.slug} event={event} showRecording />
        ))}
      </section>
    </div>
  )
}
```

- [ ] Create `app/events/[slug]/page.tsx` for individual event pages

### Task 4: Set Up Luma for Registration
- [ ] Create Luma account (free tier)
- [ ] Configure organization settings
- [ ] Test registration flow
- [ ] Get embed code for website integration

### Task 5: Plan Launch Event

**Event: "Tanzania Business Outlook 2026"**

```yaml
title: Tanzania Business Outlook 2026
type: webinar
date: 2026-02-15
time: "9:00 AM - 10:30 AM EAT"
location: hybrid
venue: "TBD - Dar es Salaam (for in-person)"
registrationUrl: https://lu.ma/tbj-outlook-2026
capacity: 200
price: Free
```

**Agenda:**
1. Welcome & TBJ Introduction (10 min) - Founder
2. Panel: "Investment Landscape 2026" (30 min) - 3 speakers
3. Audience Q&A (15 min)
4. Networking (in-person only, 30 min)

**Target Speakers:**
- [ ] Tanzania Investment Centre representative
- [ ] Local PE/VC partner (Sahara Ventures, DOB Equity)
- [ ] Bank economist (NMB, CRDB)
- [ ] DSE executive
- [ ] Ministry of Finance representative

### Task 6: Create Launch Event Content
- [ ] Create `content/events/outlook-2026.mdx`:

```mdx
---
slug: outlook-2026
title: Tanzania Business Outlook 2026
type: webinar
date: 2026-02-15
time: "9:00 AM - 10:30 AM EAT"
location: hybrid
registrationUrl: https://lu.ma/tbj-outlook-2026
capacity: 200
price: Free
speakers:
  - name: TBD
    title: Director
    company: Tanzania Investment Centre
  - name: TBD
    title: Partner
    company: Sahara Ventures
  - name: TBD
    title: Chief Economist
    company: NMB Bank
summary: Join Tanzania's top investors and analysts for our inaugural market outlook webinar.
status: upcoming
---

## What to Expect

Join Tanzania Business Journal for our inaugural event as we bring together leading voices in Tanzania's business community to discuss the investment landscape for 2026.

## Topics

- Where is deal flow concentrated?
- Key regulatory changes to watch
- Sectors with highest growth potential
- Challenges and opportunities for investors

## Who Should Attend

- Business executives
- Investors and fund managers
- Policy professionals
- Entrepreneurs
- Anyone interested in Tanzania's economy

## Format

- 60-minute webinar with expert panel
- Live Q&A with speakers
- Networking session (in-person attendees)
```

### Task 7: Create Monthly Series Template
- [ ] Define "TBJ Market Brief" format:

```yaml
title: TBJ Market Brief - February 2026
type: roundtable
date: Last Friday of month
time: "12:00 PM - 12:30 PM EAT"
location: virtual
price: Free (subscribers only)
capacity: 50
```

**Format:**
- 10 min: Month's top stories recap
- 10 min: Key data points and trends
- 10 min: Q&A with editorial team

### Task 8: Create Speaker Outreach Templates
- [ ] Create `skills/events-manager/templates/speaker-invite.md`:

```markdown
Subject: Speaking invitation: Tanzania Business Journal event

Dear [NAME],

I'm reaching out from Tanzania Business Journal, a new weekly publication covering deals, policy, and business developments across Tanzania and East Africa.

We're organizing "[EVENT NAME]" on [DATE] and would be honored to have you join our panel discussion on [TOPIC].

**Event Details:**
- Date: [DATE]
- Time: [TIME] EAT
- Format: [VIRTUAL/HYBRID]
- Expected audience: 100-200 business professionals

Your expertise in [AREA] would provide valuable insights for our audience of investors, executives, and policymakers.

Would you be available to participate? I'd be happy to schedule a call to discuss.

Best regards,
[NAME]
Tanzania Business Journal
```

### Task 9: Set Up Event Tech Stack
- [ ] Zoom Webinar or StreamYard account ($40/mo during event months)
- [ ] Luma for registration (free)
- [ ] Calendly for speaker scheduling (free)
- [ ] Recording storage (YouTube unlisted or cloud)

## Files to Create

| File | Purpose |
|------|---------|
| `app/events/page.tsx` | Events listing |
| `app/events/[slug]/page.tsx` | Individual event |
| `content/events/outlook-2026.mdx` | Launch event |
| `skills/events-manager/SKILL.md` | Event management skill |
| `skills/events-manager/templates/speaker-invite.md` | Speaker outreach |

## Files to Modify

| File | Changes |
|------|---------|
| `velite.config.ts` | Add events collection |
| Navigation | Add Events link |

## Event Calendar

| Month | Event | Type |
|-------|-------|------|
| Feb | Tanzania Business Outlook 2026 | Webinar (launch) |
| Mar | TBJ Market Brief | Roundtable |
| Apr | TBJ Market Brief | Roundtable |
| May | Fintech Focus | Sector webinar |
| Jun | TBJ Market Brief | Roundtable |
| Q3 | Mining & Resources | Sector webinar |
| Q4 | Year in Review | Major webinar |

## Tech Stack

| Tool | Purpose | Cost |
|------|---------|------|
| Zoom Webinar | Live events | $40/mo (cancel when not needed) |
| Luma | Registration | Free |
| Calendly | Speaker scheduling | Free |
| StreamYard | Multi-guest panels | $20/mo (alternative to Zoom) |
| YouTube | Recording hosting | Free |

## Verification

1. **Page**: /events page renders with upcoming/past sections
2. **Registration**: Luma registration flow works
3. **Event**: Launch event created and promoted
4. **Speakers**: 3+ speakers confirmed for launch
5. **Tech**: Webinar platform tested

## Dependencies

None - can run independently, but coordinates with launch campaign (06).

## Estimated Effort

4-5 hours (excluding speaker outreach and event execution)

## Speaker Pipeline

```
[Identify potential speaker]
        ↓
[Send speaker invite email]
        ↓
[If interested → Schedule prep call via Calendly]
        ↓
[Prep call: Discuss topics, format, logistics]
        ↓
[Send calendar invite + tech check reminder]
        ↓
[Day before: Final reminder + tech check]
        ↓
[Event day: Execute]
        ↓
[Post-event: Thank you email + recording share]
```
