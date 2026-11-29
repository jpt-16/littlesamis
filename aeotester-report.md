# AEOTester report

Generated 2026-11-29 by the [AEOTester](https://aeotester.com/?utm_source=plugin&utm_medium=report) plugin, rubric v1.2.0.

| | |
|---|---|
| Stack | static-html (plain HTML files) |
| Audited | `./`, 6 page(s) |
| Site URL | https://littlesamis.com |

## Summary

**Score: 119 / 127 (94%) - Ready for AI**

6 points do not apply to this site and are left out of the total (max 133).

| Category | Score |
|---|---:|
| AI crawler access | 18 / 18 |
| Crawlability and indexing | 18 / 18 |
| Structured data | 17 / 20 |
| Meta and social tags | 21.5 / 22 |
| Content structure and quality | 34.1 / 36 |
| Agent readiness | 10 / 13 (6 pts n/a) |

## Issues by points lost

### WARN Markdown for Agents - 0 / 3 (-3)

`agent-readiness.markdown` | assisted, inconclusive

No Markdown representation found for agents

- No markdown alternate, Link header or .md file for this page. Content negotiation cannot be seen in the repo; verify live with curl -sI -H "Accept: text/markdown" <page url>. - `index.html:3`, `accessibility.html:3`, `catering.html:3`, `contact.html:3`, `menu.html:3` and 1 more
- Pages losing points: 6 of 6

Fix: Serve a Markdown version for agents: publish a .md file per page, advertise it with <link rel="alternate" type="text/markdown" href="..."> or a Link header, and answer "Accept: text/markdown" with Content-Type: text/markdown (Cloudflare offers this as "Markdown for Agents").

### WARN Author Signals - 3.8 / 5 (-1.2)

`content.author` | assisted

Author: "Little Sami's" + expertise (MA) + 3/5 trust signals. Missing: author bio/profile

- No author bio section or link to an author/about page - `index.html:36`, `accessibility.html:35`, `catering.html:35`, `contact.html:35`, `menu.html:36` and 1 more
- No expertise signals (credentials, job title, years of experience) near the author or in the page text - `menu.html:36`
- Pages losing points: 6 of 6

Fix: Add a JSON-LD Person (name, jobTitle, sameAs) as the author. Add an author bio section with background and qualifications

## Advice (no points)

Worth knowing, but not scored: these can be deliberate choices.

### Content Signals

`ai-access.content-signals`

- robots.txt has no Content-Signal line - `robots.txt:1`

Suggestion: Add a line such as "Content-Signal: search=yes, ai-input=yes, ai-train=no" to robots.txt to state how AI may use your content (the yes/no values are your policy choice). See https://contentsignals.org/

## All checks

| Check | Status | Score | Fix |
|---|---|---:|---|
| AI Bot Crawlability | PASS | 12 / 12 | auto-fix |
| llms.txt Detection | PASS | 6 / 6 | auto-fix |
| Content Signals | ADVICE | not scored | auto-fix |
| Indexability | PASS | 8 / 8 | auto-fix |
| Sitemap Detection | PASS | 5 / 5 | auto-fix |
| SSL / HTTPS | PASS | 2 / 2 | assisted |
| HTTP Behavior | PASS | 3 / 3 | assisted |
| Structured Data | PASS | 12 / 15 | auto-fix |
| Schema Validation | PASS | 5 / 5 | auto-fix |
| Meta Title | PASS | 5 / 5 | auto-fix |
| Meta Description | PASS | 4.5 / 5 | auto-fix |
| Open Graph | PASS | 3 / 3 | auto-fix |
| Twitter Cards | PASS | 3 / 3 | auto-fix |
| Language Tags | PASS | 3 / 3 | auto-fix |
| Mobile Friendly | PASS | 3 / 3 | auto-fix |
| Semantic Headings | PASS | 8 / 8 | auto-fix |
| Content Quality | PASS | 4.3 / 5 | assisted |
| Content Freshness | PASS | 5 / 5 | assisted |
| Author Signals | WARN | 3.8 / 5 | assisted |
| Image Alt Text | PASS | 5 / 5 | assisted |
| Internal Linking | PASS | 4 / 4 | assisted |
| Accessibility | PASS | 4 / 4 | auto-fix |
| Server-Rendered Content | PASS | 6 / 6 | assisted |
| Markdown for Agents | WARN | 0 / 3 | assisted |
| Agent-Usable Controls | PASS | 4 / 4 | assisted |
| Agent Protocol Discovery | N/A | - | assisted |

## Notes

- Scores come from the repo, not a live page. Tags injected by JavaScript, headers set by your host, and server behaviour can differ in production; checks marked "predicted from config" or "inconclusive" are the ones to confirm live: ask your coding agent to audit the live URL (`/aeotester:audit https://your-site.com` in Claude Code).
- Run the AEOTester fix skill (`/aeotester:fix` in Claude Code) to apply the auto-fixable items. It shows a diff and asks before writing anything.

---

Check a live URL: https://aeotester.com/?utm_source=plugin&utm_medium=report
