# Guideflow and Interactive Product Demos — publication plan

Editorial research: 2026-12-02. English-language SelectVerdict campaign only. The publication unit is two new articles per day, bundled in the existing GitHub scheduler. No external distribution, paid ads, purchases, third-party analytics, or changes to the factory starter are in scope.

| Planned day (Asia/Tashkent) | Eligible from (UTC) | Pair | Reader intent |
| --- | --- | --- | --- |
| December 3, 2026 | 01:00 | `guideflow-free-plan` + `interactive-demo-vs-video` | Evaluate the vendor’s free offer; decide which format to build before shopping. |
| December 4, 2026 | 01:00 | `interactive-product-demo-script` + `interactive-demo-storyboard-template` | Write reader-facing sales copy; separately prepare the capture and QA handoff. |
| December 5, 2026 | 01:00 | `clickable-product-demo-from-screenshots` + `interactive-demo-analytics` | Implement a simple prototype; diagnose intent and outcomes without treating clicks as conversions. |

Eligibility begins at 06:00 Tashkent time on each date. Actual publication depends on the next scheduled GitHub Actions execution, acceptance checks, and Cloudflare Pages deployment. No article is intentionally exposed in production until its bundle is accepted. If GitHub does not execute on a planned day, the existing publisher can catch up on overdue bundles on a later run. The article date is taken from the release manifest, not the proposed calendar date.

## Topic and evidence check

- Commercial Guideflow questions are current enough to warrant documented answers. Its [current pricing](https://www.guideflow.com/pricing) shows a $0 tier, five guideflows, a watermark and a seven-day analytics window. Its table lists one member; its FAQ lists up to three. The copy preserves both instead of promising a third seat. A [third-party listing](https://www.g2.com/products/guideflow-2023-08-01/pricing) also differs from the current vendor table and was not used to quote paid prices.
- Format choice, building from captures and measuring live demos have visible contemporary editorial coverage, including [format choice](https://tday.com/blog/demo-video-or-interactive-demo), [capture docs](https://docs.guideflow.com/help/capture-a-guideflow/how-to-capture-a-guideflow) and [analytics reporting coverage](https://www.storylane.io/blog/interactive-demo-analytics-reporting). These are qualitative relevance signals, not verified Google search volumes or traffic forecasts. The two close writing topics target different jobs: writing buyer-facing copy versus producing and maintaining capture states.
- The six angles do not duplicate the published editorial manifest. The reporting workflow, click-through and calculations are original illustrative examples with synthetic data. Guideflow editor testing, real customer outcomes, current attribution and per-account quotas were not verified. Do not label the buying guide as a hands-on review or the synthetic example as a Guideflow screenshot.
- Guideflow’s [public partner documentation](https://www.guideflow.com/partners) expressly identifies bloggers and reviewers, and prohibits paid ads, misleading claims and unauthorized brand use. Reditus approval and the owner-supplied public referral destination were verified separately. Private program addenda and an actual attributed conversion were not observed. No self-referral test is allowed.

## Link policy and release gate

The Free plan buying guide links once after the verdict and the upgrade decision. The screenshot tutorial links once after explaining when Guideflow is a fit, next to a real alternative and a no-purchase fallback. Both use the central Guideflow record, `MerchantLink`, and visible adjacent commission disclosure. The format comparison, script, storyboard and analytics guide have **no direct affiliate link**. Sources use ordinary non-affiliate destinations. The affiliate link does not go directly to the pricing page; the CTA names Guideflow, not a promised offer.

Before accepting a bundle, use Editorial QA and simulate all release stages. Each released page must have its own canonical, one visible heading, library coverage, sitemap coverage, and no broken internal links; queued routes must stay absent. The existing Production Editorial QA checks the deployed pages after release. The current provider-neutral browser event is not a persistent click-count store: business outcomes are UNKNOWN until independently observed in the relevant property or partner dashboard.
