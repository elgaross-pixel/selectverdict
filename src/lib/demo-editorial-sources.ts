const checked = new Date('2026-12-02T00:00:00Z');

export function demoSource(title: string, url: string, publisher: string, supports: string) {
  return { title, url, publisher, supports, accessedAt: checked };
}

export const demoSources = {
  pricing: demoSource('Guideflow pricing and plan comparison', 'https://www.guideflow.com/pricing', 'Guideflow', 'Public Free plan limits and paid plan positioning. The table and FAQ disagree about Free seats.'),
  publicLink: demoSource('Share your public link', 'https://docs.guideflow.com/help/sharing-guideflow/share-your-public-link', 'Guideflow Help Center', 'How the vendor describes anonymous access to public demos.'),
  capture: demoSource('How to capture a guideflow', 'https://docs.guideflow.com/help/capture-a-guideflow/how-to-capture-a-guideflow', 'Guideflow Help Center', 'Documented capture methods and Chrome extension workflow; plan entitlement is separate.'),
  embed: demoSource('Embed your guideflow', 'https://docs.guideflow.com/help/sharing-guideflow/embed-your-guideflow', 'Guideflow Help Center', 'Documented iframe sharing method and public access requirement.'),
  preview: demoSource('Edit and preview a guideflow', 'https://docs.guideflow.com/help/edit-your-guideflow/how-to-edit-a-guideflow', 'Guideflow Help Center', 'Documented step editing, hotspot styling and preview controls.'),
  analytics: demoSource('General analytics', 'https://docs.guideflow.com/help/analytics/general-analytics', 'Guideflow Help Center', 'The vendor lists views, step views and a completion metric; this is not a test of account access or metric equivalence.'),
  images: demoSource('Images tutorial', 'https://www.w3.org/WAI/tutorials/images/', 'W3C Web Accessibility Initiative', 'How to provide text equivalents for information conveyed by images.'),
  writing: demoSource('Writing for web accessibility', 'https://www.w3.org/WAI/tips/writing/', 'W3C Web Accessibility Initiative', 'Clear writing, descriptive labels and alternatives to visual or audio content.'),
  search: demoSource('Using Search Console and Google Analytics data for SEO', 'https://developers.google.com/search/docs/monitor-debug/google-analytics-search-console', 'Google Search Central', 'Search clicks and on-site sessions answer different questions and need not match.'),
};
