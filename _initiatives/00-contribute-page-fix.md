# 00: Contribute Page Fix

## Goal

Fix the `/contribute` page branding from "Distressed Investors Journal" to "Tanzania Business Journal" and update prompts for Tanzania business context.

## Success Criteria

- [ ] All "Distressed Investors Journal" references replaced with "Tanzania Business Journal"
- [ ] Interview prompts updated to Tanzania business topics
- [ ] Footer copyright updated
- [ ] Page renders correctly with new branding

## Current State

The contribute page at `app/contribute/page.tsx` was copied from another project and contains incorrect branding:
- Line 130: "Distressed Investors Journal"
- Lines 154-155: "distressed investing community"
- Lines 23-46: Distressed investing prompts
- Lines 325, 413-414, 452: Additional distressed investing references

## Implementation Tasks

### Task 1: Update Page Title and Headers
- [ ] Change "Distressed Investors Journal" → "Tanzania Business Journal" (line ~130)
- [ ] Update meta description if present

### Task 2: Replace Interview Prompts
- [ ] Delete current distressed investing prompts (lines 23-46)
- [ ] Add new Tanzania business prompts:

```typescript
const prompts = [
  {
    title: "Tanzania's Investment Outlook",
    description:
      "What sectors show the most promise for investment in Tanzania? Where are you seeing deal flow? What challenges do investors face?",
    category: "Investment Insights",
  },
  {
    title: "Navigating Tanzania's Regulatory Environment",
    description:
      "Share your experience with licensing, compliance, or recent regulatory changes. What should business leaders know?",
    category: "Regulation & Policy",
  },
  {
    title: "Building for East African Markets",
    description:
      "What's unique about building a business in Tanzania? How does the market differ from Kenya or other regional hubs?",
    category: "Market Strategy",
  },
  {
    title: "Technology & Innovation in Tanzania",
    description:
      "How is technology transforming your sector? What innovations are you seeing in fintech, agritech, or logistics?",
    category: "Technology",
  },
]
```

### Task 3: Update Community References
- [ ] Change "distressed investing community" → "Tanzania business community" (lines 154-155)
- [ ] Update any other community references

### Task 4: Update Bio Placeholder
- [ ] Change distressed investing bio example → Tanzania business example (lines 413-414)

### Task 5: Update Footer
- [ ] Change copyright to "Tanzania Business Journal" (line 452)
- [ ] Verify year is current (2026)

### Task 6: Test Page
- [ ] Run `pnpm dev`
- [ ] Navigate to `/contribute`
- [ ] Verify all text shows Tanzania Business Journal branding
- [ ] Test form submission flow (voice recording, written, pitch)

## Files to Modify

| File | Changes |
|------|---------|
| `app/contribute/page.tsx` | All branding updates |

## Verification

1. **Visual Check**: Open http://localhost:3000/contribute
2. **Text Search**: Run `grep -r "Distressed" app/contribute/` - should return empty
3. **Text Search**: Run `grep -r "distressed" app/contribute/` - should return empty
4. **Form Test**: Submit a test response to verify form works

## Dependencies

None - this is a prerequisite for other initiatives.

## Estimated Effort

30 minutes

## Notes

- The contribute page has three modes: Voice Interview, Written Response, Article Pitch
- Voice recording functionality should be preserved (uses browser MediaRecorder API)
- Form validation and submission logic should remain unchanged
