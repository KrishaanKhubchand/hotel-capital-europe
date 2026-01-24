# 02: Newsletter Setup

## Goal

Set up automated weekly newsletter distribution via Buttondown with subscriber management and website signup integration.

## Success Criteria

- [ ] Buttondown account created and configured
- [ ] Newsletter sends automatically every Friday at 9am EAT
- [ ] Website signup form connected to Buttondown
- [ ] Send history tracked in state file
- [ ] Unsubscribe handling works correctly

## Current State

- Newsletter generation skill exists: `skills/newsletter-tbj/`
- HTML email template ready: `skills/newsletter-tbj/templates/newsletter.html`
- Newsletter generates to `_output/newsletters/YYYY-MM-DD-tbj.{md,html}`
- **MISSING**: Email distribution, subscriber management, scheduled send
- Website has non-functional subscribe form in `components/homepage-client.tsx`

## Implementation Tasks

### Task 1: Set Up Buttondown Account
- [ ] Create account at https://buttondown.email
- [ ] Configure sender settings:
  - From name: "Tanzania Business Journal"
  - From email: newsletter@tanzaniabusinessjournal.com (or your domain)
- [ ] Get API key from Settings → API
- [ ] Add `BUTTONDOWN_API_KEY` to GitHub Secrets

### Task 2: Create Newsletter Send Skill
- [ ] Create `skills/newsletter-send/SKILL.md`:

```markdown
# Newsletter Send Skill

Send the generated newsletter via Buttondown email API.

## Trigger

Use when: `/newsletter-send`, "send newsletter", "distribute newsletter"

## Prerequisites

- Newsletter generated at `_output/newsletters/YYYY-MM-DD-tbj.html`
- `BUTTONDOWN_API_KEY` environment variable set

## Workflow

### Step 1: Find Latest Newsletter

```bash
# Find most recent newsletter HTML
LATEST=$(ls -t _output/newsletters/*-tbj.html | head -1)
```

### Step 2: Prepare Email Content

1. Read the HTML file
2. Extract date from filename for subject line
3. Replace `{{UNSUBSCRIBE_URL}}` with `{{ unsubscribe_url }}`
4. Replace `{{WEB_VERSION_URL}}` with actual archive URL (if available)

### Step 3: Send via Buttondown API

```bash
curl -X POST https://api.buttondown.email/v1/emails \
  -H "Authorization: Token $BUTTONDOWN_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "subject": "TBJ Weekly: [DATE]",
    "body": "<html content here>",
    "status": "sent"
  }'
```

### Step 4: Update State

Update `_output/state/newsletter-state.json`:
```json
{
  "lastSent": "2026-01-24T06:00:00Z",
  "issueNumber": 1,
  "recipientCount": 150
}
```
```

### Task 3: Create Newsletter Pipeline Workflow
- [ ] Create `.github/workflows/newsletter-pipeline.yml`:

```yaml
name: Newsletter Pipeline

on:
  schedule:
    - cron: '0 6 * * 5'  # Friday 6am UTC = 9am EAT
  workflow_dispatch:
    inputs:
      skip_send:
        description: 'Generate but do not send'
        required: false
        default: 'false'
        type: boolean

env:
  NODE_VERSION: '20'

jobs:
  newsletter:
    runs-on: ubuntu-latest
    timeout-minutes: 30

    steps:
      - uses: actions/checkout@v4

      - uses: pnpm/action-setup@v4

      - uses: actions/setup-node@v4
        with:
          node-version: ${{ env.NODE_VERSION }}
          cache: 'pnpm'

      - run: pnpm install --frozen-lockfile

      - name: Generate Newsletter
        env:
          ANTHROPIC_API_KEY: ${{ secrets.ANTHROPIC_API_KEY }}
        run: |
          echo "Generating newsletter..."
          # Run /newsletter-tbj skill via Claude Code
          # Or implement as Node script

      - name: Send Newsletter
        if: ${{ github.event.inputs.skip_send != 'true' }}
        env:
          BUTTONDOWN_API_KEY: ${{ secrets.BUTTONDOWN_API_KEY }}
        run: |
          LATEST=$(ls -t _output/newsletters/*-tbj.html | head -1)
          DATE=$(basename $LATEST | cut -d'-' -f1-3)

          # Send via Buttondown API
          curl -X POST https://api.buttondown.email/v1/emails \
            -H "Authorization: Token $BUTTONDOWN_API_KEY" \
            -H "Content-Type: application/json" \
            -d @- << EOF
          {
            "subject": "TBJ Weekly: $DATE",
            "body": "$(cat $LATEST | jq -Rs .)",
            "status": "sent"
          }
          EOF

      - name: Commit state
        run: |
          git config user.name "github-actions[bot]"
          git config user.email "github-actions[bot]@users.noreply.github.com"
          git add _output/newsletters/ _output/state/
          git diff --staged --quiet || git commit -m "Newsletter: $(date +%Y-%m-%d)"
          git push
```

### Task 4: Connect Website Signup Form
- [ ] Option A: Buttondown embed form

Update `components/homepage-client.tsx`:
```tsx
<form
  action="https://buttondown.email/api/emails/embed-subscribe/tbj"
  method="post"
  target="popupwindow"
  className="flex gap-2"
>
  <input
    type="email"
    name="email"
    placeholder="Your email address"
    required
    className="..."
  />
  <button type="submit">Subscribe Free</button>
</form>
```

- [ ] Option B: API-based subscription (more control)

Create `app/api/subscribe/route.ts`:
```typescript
export async function POST(request: Request) {
  const { email } = await request.json()

  const response = await fetch('https://api.buttondown.email/v1/subscribers', {
    method: 'POST',
    headers: {
      'Authorization': `Token ${process.env.BUTTONDOWN_API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ email })
  })

  if (response.ok) {
    return Response.json({ success: true })
  }

  const error = await response.json()
  return Response.json({ success: false, error }, { status: 400 })
}
```

### Task 5: Update Newsletter Template
- [ ] Open `skills/newsletter-tbj/templates/newsletter.html`
- [ ] Replace `{{UNSUBSCRIBE_URL}}` with `{{ unsubscribe_url }}` (Buttondown merge tag)
- [ ] Update footer contact email to real address

### Task 6: Create State File
- [ ] Create `_output/state/newsletter-state.json`:

```json
{
  "lastSent": null,
  "issueNumber": 0,
  "history": []
}
```

### Task 7: Test End-to-End
- [ ] Generate test newsletter: run `/newsletter-tbj`
- [ ] Send test email to personal address via Buttondown dashboard
- [ ] Test signup form on localhost
- [ ] Verify unsubscribe link works

## Files to Create

| File | Purpose |
|------|---------|
| `skills/newsletter-send/SKILL.md` | Distribution skill |
| `.github/workflows/newsletter-pipeline.yml` | Weekly automation |
| `app/api/subscribe/route.ts` | API endpoint (Option B) |
| `_output/state/newsletter-state.json` | Send tracking |

## Files to Modify

| File | Changes |
|------|---------|
| `components/homepage-client.tsx` | Connect signup form |
| `skills/newsletter-tbj/templates/newsletter.html` | Buttondown merge tags |

## Secrets to Add (GitHub)

| Secret | Purpose |
|--------|---------|
| `BUTTONDOWN_API_KEY` | Newsletter sending |

## Verification

1. **Buttondown Dashboard**: Verify account configured
2. **Test Send**: Manual send to test email
3. **Signup Flow**: Submit email on localhost, check Buttondown subscribers
4. **Unsubscribe**: Click unsubscribe link, verify removal
5. **Workflow**: Trigger `newsletter-pipeline.yml` manually

## Dependencies

None - can run independently.

## Estimated Effort

2-3 hours

## Notes

- Buttondown free tier: 100 subscribers
- Consider upgrading when > 100 subscribers ($9/mo for 1,000)
- Newsletter archive page on website is optional enhancement
- Consider adding web version URL to header
