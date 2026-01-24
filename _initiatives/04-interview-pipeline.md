# 04: Interview Pipeline

## Goal

Build a complete interview processing system from submission through transcription to publication.

## Success Criteria

- [ ] Submissions saved to `_output/submissions/pending/`
- [ ] Voice recordings transcribed (Whisper API or manual)
- [ ] Editorial review workflow with status tracking
- [ ] Interview articles generated in proper MDX format
- [ ] Contributor approval step before publishing

## Current State

- Contribute page has voice recording capability (browser MediaRecorder API)
- No backend to receive/store submissions
- No transcription pipeline
- No editorial workflow for review
- Outreach system (03) feeds interested contributors to this pipeline

## Implementation Tasks

### Task 1: Create Submission Directory Structure
- [ ] Create directory structure:

```
_output/
├── submissions/
│   ├── pending/          # New submissions awaiting review
│   ├── reviewed/         # Processed submissions
│   └── published/        # Archived published content
└── interviews/
    ├── scheduled/        # Upcoming interviews
    ├── in-progress/      # Recording/editing
    └── ready-to-publish/ # Final drafts
```

### Task 2: Create Submission API Endpoint
- [ ] Create `app/api/submissions/route.ts`:

```typescript
import { NextRequest, NextResponse } from 'next/server'
import { writeFile, mkdir } from 'fs/promises'
import path from 'path'

export async function POST(request: NextRequest) {
  const formData = await request.formData()

  const type = formData.get('type') as string // 'interview' | 'written' | 'pitch'
  const name = formData.get('name') as string
  const email = formData.get('email') as string
  const title = formData.get('title') as string
  const company = formData.get('company') as string
  const bio = formData.get('bio') as string
  const content = formData.get('content') as string | File

  const submissionId = `sub-${Date.now()}`
  const date = new Date().toISOString().split('T')[0]

  // Handle audio file for voice interviews
  let audioPath = null
  if (type === 'interview' && content instanceof File) {
    const audioDir = path.join(process.cwd(), 'public/uploads/audio')
    await mkdir(audioDir, { recursive: true })

    const buffer = Buffer.from(await content.arrayBuffer())
    audioPath = `/uploads/audio/${submissionId}.webm`
    await writeFile(path.join(process.cwd(), 'public', audioPath), buffer)
  }

  // Create submission record
  const submission = {
    submissionId,
    type,
    receivedAt: new Date().toISOString(),
    contributor: { name, email, title, company, bio },
    content: {
      audioUrl: audioPath,
      text: typeof content === 'string' ? content : null,
      promptUsed: formData.get('prompt') as string || null,
    },
    status: 'pending-review',
    editorialNotes: null,
    assignedTo: null,
  }

  // Save submission
  const pendingDir = path.join(process.cwd(), '_output/submissions/pending')
  await mkdir(pendingDir, { recursive: true })

  const filename = `${date}-${type}-${name.toLowerCase().replace(/\s+/g, '-')}.json`
  await writeFile(
    path.join(pendingDir, filename),
    JSON.stringify(submission, null, 2)
  )

  // TODO: Send notification email to editorial team

  return NextResponse.json({ success: true, submissionId })
}
```

### Task 3: Create Interview Manager Skill
- [ ] Create `skills/interview-manager/SKILL.md`:

```markdown
# Interview Manager Skill

Manage the interview pipeline from scheduling to publication.

## Trigger
`/interview-manager` or "manage interviews"

## Commands

### List Pending
Show all pending interviews from interview-queue.json

### Schedule Interview
1. Select contributor from queue
2. Send format options email (voice/written/live)
3. On response, send appropriate materials
4. Update queue status to "scheduled"

### Process Submission
1. Find new submissions in `_output/submissions/pending/`
2. For voice: Transcribe using Whisper API
3. Generate draft article in interview format
4. Move to `_output/interviews/in-progress/`

### Send for Approval
1. Generate preview link
2. Email contributor for review
3. Track approval status

### Publish
1. Move approved article to `_output/drafts/articles/`
2. Run article-publisher skill
3. Archive submission to `_output/submissions/published/`
```

### Task 4: Create Question Banks
- [ ] Create `skills/interview-manager/question-banks/fintech.md`:

```markdown
# Fintech Interview Questions

## Market Overview
1. How would you describe the current state of Tanzania's fintech ecosystem?
2. What regulatory changes have had the most impact on fintech operations?

## Business Strategy
3. What customer segments are you seeing the most growth in?
4. How do you balance innovation with regulatory compliance?

## Outlook
5. What opportunities do you see emerging in the next 12-18 months?
6. What do outside observers often misunderstand about Tanzania's fintech market?

## Personal
7. What's the most valuable lesson you've learned building in this market?
8. What advice would you give to founders entering East African fintech?
```

- [ ] Create similar files for: `mining.md`, `regulation.md`, `infrastructure.md`, `agriculture.md`, `general.md`

### Task 5: Create Submission Processor Skill
- [ ] Create `skills/submission-processor/SKILL.md`:

```markdown
# Submission Processor Skill

Process incoming submissions from the contribute page.

## Trigger
`/submission-processor` or "process submissions"

## Workflow

### Step 1: Scan Pending Folder
Read all JSON files in `_output/submissions/pending/`

### Step 2: Process Each Submission

For voice submissions:
1. Download audio file
2. Transcribe using Whisper API:
   ```bash
   curl https://api.openai.com/v1/audio/transcriptions \
     -H "Authorization: Bearer $OPENAI_API_KEY" \
     -F file="@audio.webm" \
     -F model="whisper-1"
   ```
3. Generate Q&A structure from transcript
4. Create draft MDX article

For written submissions:
1. Format and structure content
2. Add editorial suggestions
3. Create draft MDX article

For article pitches:
1. Review pitch content
2. If approved, assign to contributor
3. Set up deadline and milestones

### Step 3: Generate Draft Article

Use template from `skills/interview-manager/templates/interview-article.mdx.template`:

```mdx
---
slug: {{SLUG}}
headline: "{{CONTRIBUTOR_NAME}} on {{TOPIC}}"
deck: "{{DECK}}"
category: {{CATEGORY}}
type: Interview
date: {{DATE}}
author:
  name: {{CONTRIBUTOR_NAME}}
  role: {{CONTRIBUTOR_TITLE}}
  email: {{CONTRIBUTOR_EMAIL}}
readTime: {{READ_TIME}}
isPremium: false
---

*{{CONTRIBUTOR_NAME}} is {{CONTRIBUTOR_BIO}}. This interview was conducted in {{MONTH}} {{YEAR}}.*

---

**TBJ: {{QUESTION_1}}**

{{ANSWER_1}}

**TBJ: {{QUESTION_2}}**

{{ANSWER_2}}

---

*This interview has been edited for length and clarity.*
```

### Step 4: Update Status
Move processed submission to `_output/submissions/reviewed/`
Add draft to `_output/interviews/in-progress/`
```

### Task 6: Create Interview Article Template
- [ ] Create `skills/interview-manager/templates/interview-article.mdx.template`

### Task 7: Connect Contribute Page to API
- [ ] Update `app/contribute/page.tsx` to submit to `/api/submissions`:

```typescript
const handleSubmit = async () => {
  const formData = new FormData()
  formData.append('type', contributionType)
  formData.append('name', formState.name)
  formData.append('email', formState.email)
  // ... other fields

  if (contributionType === 'interview' && audioBlob) {
    formData.append('content', audioBlob, 'recording.webm')
  } else {
    formData.append('content', formState.content)
  }

  const response = await fetch('/api/submissions', {
    method: 'POST',
    body: formData,
  })

  if (response.ok) {
    // Show success message
  }
}
```

### Task 8: Set Up Transcription
- [ ] Add `OPENAI_API_KEY` to environment for Whisper API
- [ ] Or use local Whisper model for cost savings

## Files to Create

| File | Purpose |
|------|---------|
| `app/api/submissions/route.ts` | Receive submissions |
| `skills/interview-manager/SKILL.md` | Pipeline management |
| `skills/submission-processor/SKILL.md` | Process submissions |
| `skills/interview-manager/question-banks/*.md` | Question templates |
| `skills/interview-manager/templates/interview-article.mdx.template` | Article template |

## Files to Modify

| File | Changes |
|------|---------|
| `app/contribute/page.tsx` | Connect to API, handle submission |

## Directory Structure

```
_output/
├── submissions/
│   ├── pending/
│   │   └── 2026-01-24-interview-john-doe.json
│   ├── reviewed/
│   └── published/
└── interviews/
    ├── scheduled/
    ├── in-progress/
    │   └── doe-fintech-outlook.mdx
    └── ready-to-publish/
```

## Secrets Required

| Secret | Purpose |
|--------|---------|
| `OPENAI_API_KEY` | Whisper transcription |

## Verification

1. **Submission**: Test form on /contribute, check pending folder
2. **Audio**: Voice recording saves correctly
3. **Transcription**: Audio transcribes to text
4. **Draft**: Interview article generated in MDX format
5. **Flow**: Submission moves through statuses correctly

## Dependencies

- 00-contribute-page-fix.md (branding must be fixed first)
- 03-contributor-outreach.md (feeds contributors to this pipeline)

## Estimated Effort

4-5 hours

## Interview Workflow Summary

```
[Contributor responds to outreach: "I'm interested"]
                    ↓
[Send format options: Voice / Written / Live]
                    ↓
[Contributor chooses format]
                    ↓
[If Voice] → Send questions + recording link
[If Written] → Send questions document
[If Live] → Send Calendly link
                    ↓
[Submission received in _output/submissions/pending/]
                    ↓
[/submission-processor runs]
                    ↓
[Transcribe (if voice) → Generate draft]
                    ↓
[Editorial review in _output/interviews/in-progress/]
                    ↓
[Send draft to contributor for approval]
                    ↓
[On approval → Move to ready-to-publish]
                    ↓
[/article-publisher → content/articles/]
```
