/**
 * Prompt templates for pipeline phases
 *
 * These prompts invoke the skills defined in the skills/ directory.
 * The agent will load and execute the corresponding SKILL.md instructions.
 */

import type { PipelineMode } from "./types";

/**
 * Research phase prompt
 * Invokes the /deals-research skill with the appropriate mode
 */
export function getResearchPrompt(mode: PipelineMode): string {
  const modeFlag = mode === "mixed" ? "" : ` --mode ${mode}`;
  return `Execute the /deals-research${modeFlag} skill.

Your task is to research and discover recent Tanzania business news and deals.

Follow the complete workflow in skills/deals-research/SKILL.md:
1. Load configuration from skills/deals-research/sources.json
2. Load state from _output/state/deals-pipeline.json
3. Calculate the appropriate time window
4. Execute searches using WebSearch
5. Check primary and secondary sources using WebFetch
6. Filter results based on the mode (${mode})
7. Extract structured data
8. Validate source freshness (reject articles older than 7 days)
9. Deduplicate against published slugs
10. Score and rank results
11. Save output to _output/research/
12. Update state file

Report the number of deals/news items found and saved.`;
}

/**
 * Write phase prompt
 * Invokes the /deals-writer skill
 */
export function getWritePrompt(): string {
  return `Execute the /deals-writer skill.

Your task is to generate professional articles from the research data.

Follow the complete workflow in skills/deals-writer/SKILL.md:
1. Load the most recent research file from _output/research/
2. Load the style guide from skills/deals-writer/STYLE_GUIDE.md
3. Select 3-5 top items by score
4. Generate URL-friendly slugs
5. Write articles in prose format (400-600 words for deals, 250-400 for news)
6. Apply anti-hallucination rules (no fabricated quotes or numbers)
7. Save drafts to _output/drafts/articles/
8. Update state with pending drafts

CRITICAL RULES:
- Write in flowing prose paragraphs, NOT bullet lists
- Only use quotes that exist in the source material
- Only use numbers that are verifiable from the source
- No speculation or invented analyst opinions

Report the number of articles written and their slugs.`;
}

/**
 * Publish phase prompt
 * Invokes the /article-publisher skill
 */
export function getPublishPrompt(): string {
  return `Execute the /article-publisher skill.

Your task is to validate and publish article drafts to the live content directory.

Follow the complete workflow in skills/article-publisher/SKILL.md:
1. Load state from _output/state/deals-pipeline.json
2. Scan _output/drafts/articles/ for MDX files
3. Validate each article's frontmatter and content
4. Check for duplicate slugs
5. Source images for articles (use Brave Image Search or fallbacks)
6. Move validated articles to content/articles/{category}/
7. Generate fingerprints for deal articles
8. Update state file with published slugs
9. Archive processed drafts

Report the number of articles published and their URLs.`;
}

/**
 * Full pipeline prompt (all phases)
 */
export function getFullPipelinePrompt(mode: PipelineMode): string {
  return `Execute the complete Tanzania Business Journal content pipeline.

You will run three phases in sequence:

## Phase 1: Research
${getResearchPrompt(mode)}

## Phase 2: Write
${getWritePrompt()}

## Phase 3: Publish
${getPublishPrompt()}

---

Execute each phase completely before moving to the next. If any phase fails,
report the error and stop. Do not proceed with subsequent phases if the
previous phase did not produce output.

At the end, provide a summary of:
- Research: How many items were discovered
- Writing: How many articles were created
- Publishing: How many articles were published and their URLs`;
}
