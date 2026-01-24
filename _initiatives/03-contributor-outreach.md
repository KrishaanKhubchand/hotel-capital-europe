# 03: Contributor Outreach Workflow

## Goal

Build a monthly contributor outreach system with a file-based database, SmartLead email automation, and daily response processing.

## Success Criteria

- [ ] Contributor database at `_output/state/contributors.json`
- [ ] Outreach skill created with email templates
- [ ] SmartLead integration working for campaigns
- [ ] Daily workflow processes responses
- [ ] 30+ prospects added, 8-10 responses per month

## Current State

- `/contribute` page exists with voice recording, written response, article pitch forms
- Page needs branding fix (see 00-contribute-page-fix.md)
- No contributor database/CRM exists
- No outreach templates or tracking
- SmartLead MCP tools available

## Implementation Tasks

### Task 1: Create Contributor Database
- [ ] Create `_output/state/contributors.json`:

```json
{
  "lastUpdated": "2026-01-24T10:00:00Z",
  "contributors": [],
  "statusCounts": {
    "prospect": 0,
    "contacted": 0,
    "responded": 0,
    "committed": 0,
    "submitted": 0,
    "published": 0,
    "declined": 0,
    "no-response": 0
  }
}
```

### Task 2: Define Contributor Schema
Each contributor record:
```json
{
  "id": "contrib-001",
  "name": "John Mwakasege",
  "email": "john.mwakasege@example.com",
  "title": "CEO",
  "company": "Tanzania Fintech Association",
  "linkedIn": "linkedin.com/in/johnmwakasege",
  "expertise": ["fintech", "regulation", "mobile-money"],
  "location": "Dar es Salaam",
  "status": "prospect",
  "source": "conference-speaker",
  "addedDate": "2026-01-15",
  "notes": "Met at TZ Fintech Summit 2025",
  "outreach": {
    "lastContacted": null,
    "contactCount": 0,
    "lastResponse": null,
    "responseStatus": null,
    "preferredFormat": null
  },
  "contributions": [],
  "tags": ["tier-1", "fintech-expert"]
}
```

### Task 3: Create Outreach Skill
- [ ] Create `skills/contributor-outreach/SKILL.md`:

```markdown
# Contributor Outreach Skill

Run monthly outreach to potential contributors.

## Trigger
`/contributor-outreach` or "run outreach campaign"

## Workflow

### Step 1: Load Contributor Database
Read `_output/state/contributors.json`

### Step 2: Filter Outreach Candidates
Select contributors where:
- status = "prospect" OR
- status = "no-response" AND lastContacted < 30 days ago

Limit to 10-15 per batch.

### Step 3: Research Each Contributor
For each contributor:
1. Check for recent news about their company
2. Find recent TBJ articles matching their expertise
3. Note any personal hooks (awards, speaking, etc.)

### Step 4: Personalize Templates
Load template from `skills/contributor-outreach/templates/`
Replace variables:
- {{FIRST_NAME}}
- {{COMPANY}}
- {{EXPERTISE_AREA}}
- {{RECENT_TOPIC_1}}, {{RECENT_TOPIC_2}}, {{RECENT_TOPIC_3}}
- {{PERSONAL_HOOK}}

### Step 5: Create SmartLead Campaign
Using MCP tools:
1. `mcp__smartlead__smartlead_campaigns_create` - Create campaign
2. `mcp__smartlead__smartlead_leads_add` - Add contributors
3. `mcp__smartlead__smartlead_campaigns_save_sequences` - Set email sequence
4. `mcp__smartlead__smartlead_campaigns_update_status` - Start campaign

### Step 6: Update State
Update contributors.json:
- Set status = "contacted"
- Set lastContacted = now
- Increment contactCount

### Step 7: Output Summary
Write summary to `_output/outreach/campaigns/YYYY-MM/summary.md`
```

### Task 4: Create Email Templates
- [ ] Create `skills/contributor-outreach/templates/initial-outreach.md`:

```markdown
Subject: Share your expertise with Tanzania Business Journal readers?

Hi {{FIRST_NAME}},

I'm reaching out from Tanzania Business Journal, where we cover deals, policy, and business developments across Tanzania and East Africa.

Given your work at {{COMPANY}} in {{EXPERTISE_AREA}}, I thought you might be interested in contributing to our publication. We're looking for practitioners who can share real insights with our readership of business professionals, investors, and policymakers.

We offer two contribution formats:

**1. Short Interview (15-20 min)**
- Asynchronous voice recording at your convenience
- We handle all editing and transcription
- Published as a Q&A feature

**2. Long-Form Article (800-1200 words)**
- Your bylined analysis on a topic of your choice
- Editorial support from our team
- Full attribution and promotion

Would either format interest you? Happy to share more details.

Best,
{{SENDER_NAME}}
Editorial Team
Tanzania Business Journal
editorial@tanzaniabusinessjournal.com
```

- [ ] Create `skills/contributor-outreach/templates/follow-up-1.md`:

```markdown
Subject: Re: Share your expertise with Tanzania Business Journal readers?

Hi {{FIRST_NAME}},

Following up on my note from last week about contributing to Tanzania Business Journal.

Recent topics our readers have engaged with:
- {{RECENT_TOPIC_1}}
- {{RECENT_TOPIC_2}}
- {{RECENT_TOPIC_3}}

If any of these intersect with your expertise at {{COMPANY}}, we'd love to feature your perspective.

The interview format is especially low-lift—just 15-20 minutes of voice recording using our online tool.

Let me know if you'd like to discuss.

Best,
{{SENDER_NAME}}
```

- [ ] Create `skills/contributor-outreach/templates/follow-up-2.md`:

```markdown
Subject: Last check-in: TBJ contributor opportunity

Hi {{FIRST_NAME}},

One final note on the Tanzania Business Journal contributor opportunity.

If now isn't the right time, no worries at all. I'll plan to reach out again in a few months unless you'd prefer I not.

If you'd like to contribute at some point, just reply to this email or visit tanzaniabusinessjournal.com/contribute.

Thanks for your time,
{{SENDER_NAME}}
```

### Task 5: Create Outreach State File
- [ ] Create `_output/state/outreach-state.json`:

```json
{
  "campaigns": [],
  "lastCampaignDate": null,
  "totalOutreachSent": 0,
  "totalResponses": 0,
  "responseRate": 0
}
```

### Task 6: Create Daily Check Skill
- [ ] Create `skills/outreach-daily/SKILL.md`:

```markdown
# Outreach Daily Check

Process responses and update contributor database.

## Trigger
`/outreach-daily` or run automatically at 9am EAT

## Workflow

### Step 1: Check SmartLead for Responses
`mcp__smartlead__smartlead_analytics_get_message_history`

### Step 2: Process Each Response
For each new response:
- If interested: Update status to "responded", add to interview queue
- If declined: Update status to "declined"
- If questions: Draft reply, queue in SmartLead

### Step 3: Update Contributors Database
Update `_output/state/contributors.json` with new statuses

### Step 4: Generate Daily Report
Write to `_output/outreach/daily-reports/YYYY-MM-DD.md`
```

### Task 7: Create Interview Queue
- [ ] Create `_output/state/interview-queue.json`:

```json
{
  "scheduled": [],
  "inProgress": [],
  "readyToPublish": []
}
```

### Task 8: Seed Initial Prospects
- [ ] Add 20-30 initial prospects to contributors.json:
  - DSE listed company executives
  - Bank executives (NMB, CRDB, Equity)
  - Fintech founders
  - Conference speakers from recent events
  - People quoted in TBJ articles

## Files to Create

| File | Purpose |
|------|---------|
| `skills/contributor-outreach/SKILL.md` | Outreach skill |
| `skills/contributor-outreach/templates/initial-outreach.md` | First email |
| `skills/contributor-outreach/templates/follow-up-1.md` | Day 5 follow-up |
| `skills/contributor-outreach/templates/follow-up-2.md` | Day 12 follow-up |
| `skills/outreach-daily/SKILL.md` | Daily response check |
| `_output/state/contributors.json` | Master database |
| `_output/state/outreach-state.json` | Campaign tracking |
| `_output/state/interview-queue.json` | Interview pipeline |

## Directory Structure

```
_output/
├── state/
│   ├── contributors.json
│   ├── outreach-state.json
│   └── interview-queue.json
└── outreach/
    ├── campaigns/
    │   └── 2026-02/
    │       └── summary.md
    └── daily-reports/
        └── 2026-01-24.md
```

## MCP Tools Required

| Tool | Purpose |
|------|---------|
| `mcp__smartlead__smartlead_campaigns_create` | Create campaign |
| `mcp__smartlead__smartlead_leads_add` | Add leads |
| `mcp__smartlead__smartlead_campaigns_save_sequences` | Email sequence |
| `mcp__smartlead__smartlead_campaigns_update_status` | Start/stop |
| `mcp__smartlead__smartlead_analytics_get_message_history` | Get responses |
| `mcp__apollo-io__people_search` | Find prospects |
| `mcp__apollo-io__people_enrichment` | Enrich data |

## Verification

1. **Database**: `contributors.json` has 20+ prospects
2. **SmartLead**: Campaign created and running
3. **Templates**: All 3 email templates in place
4. **Daily Check**: Response processing works
5. **Queue**: Interested responses move to interview queue

## Dependencies

- 00-contribute-page-fix.md (contribute page should be branded correctly)

## Estimated Effort

3-4 hours

## Monthly Targets

| Month | Prospects | Outreach | Responses | Interviews |
|-------|-----------|----------|-----------|------------|
| 1 | 50 | 30 | 8-10 | 2-3 |
| 2 | 40 | 40 | 10-12 | 3-4 |
| 3 | 30 | 35 | 10-12 | 4-5 |
