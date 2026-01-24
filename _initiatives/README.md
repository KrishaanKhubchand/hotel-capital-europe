# Tanzania Business Journal - Initiatives

> **⚠️ IMPORTANT: This folder must be committed to git.**  
> These are critical project planning documents. If this folder is untracked, run:
> ```bash
> git add _initiatives/ && git commit -m "Add initiatives planning docs"
> ```

This folder contains standalone plan files for each TBJ workstream. Each file is designed to be executed by a fresh agent independently.

## Quick Start

```bash
# Example: Run an initiative with Claude Code
claude "Execute the plan in _initiatives/01-daily-publishing.md"
```

## Initiative Index

| # | Initiative | Status | Dependencies |
|---|------------|--------|--------------|
| 00 | [Contribute Page Fix](00-contribute-page-fix.md) | Not Started | None |
| 01 | [Daily Publishing](01-daily-publishing.md) | Not Started | None |
| 02 | [Newsletter Setup](02-newsletter-setup.md) | Not Started | None |
| 03 | [Contributor Outreach](03-contributor-outreach.md) | Not Started | 00 |
| 04 | [Interview Pipeline](04-interview-pipeline.md) | Not Started | 00, 03 |
| 05 | [SEO Atlas](05-seo-atlas.md) | Not Started | None |
| 06 | [Launch Campaign](06-launch-campaign.md) | Not Started | 02 |
| 07 | [Events Pipeline](07-events-pipeline.md) | Not Started | None |
| 08 | [Fellowship Program](08-fellowship.md) | Not Started | 00 |
| 09 | [Monetization](09-monetization.md) | Not Started | 02, 06 |

## Dependency Graph

```
00-contribute-page-fix
├── 03-contributor-outreach
│   └── 04-interview-pipeline
└── 08-fellowship

02-newsletter-setup
├── 06-launch-campaign
│   └── 09-monetization
└── 09-monetization

Independent:
├── 01-daily-publishing
├── 05-seo-atlas
└── 07-events-pipeline
```

## Recommended Execution Order

**Phase 1 (Parallel):**
- 00-contribute-page-fix
- 01-daily-publishing
- 02-newsletter-setup

**Phase 2 (After Phase 1):**
- 03-contributor-outreach
- 05-seo-atlas
- 06-launch-campaign

**Phase 3 (After Phase 2):**
- 04-interview-pipeline
- 07-events-pipeline
- 08-fellowship

**Phase 4 (After audience growth):**
- 09-monetization

## File Format

Each initiative file follows this structure:

```markdown
# Initiative Title

## Goal
One-sentence success statement

## Success Criteria
- [ ] Measurable outcome 1
- [ ] Measurable outcome 2

## Current State
What exists today

## Implementation Tasks
Step-by-step checklist

## Files to Create
New files needed

## Files to Modify
Existing files to change

## Verification
How to confirm completion

## Dependencies
Other initiatives required first
```

## Status Key

| Status | Meaning |
|--------|---------|
| Not Started | Ready for execution |
| In Progress | Agent actively working |
| Blocked | Waiting on dependency |
| Complete | Verified done |
