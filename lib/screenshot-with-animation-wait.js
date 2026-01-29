/**
 * Capture desktop + mobile screenshots after waiting for animations and
 * scrolling through the page to trigger lazy-loaded / scroll-based content.
 *
 * Use this instead of a quick scroll + short delay to avoid missing animated
 * or dynamically revealed elements.
 */

const path = require("path");

const DESKTOP_VIEWPORT = { width: 1920, height: 1080 };
const MOBILE_VIEWPORT = { width: 375, height: 812 };

const INITIAL_WAIT_MS = 2800;   // wait after load for above-the-fold animations
const SCROLL_STEP_PX = 400;
const SCROLL_STEP_MS = 450;
const SETTLE_AFTER_SCROLL_MS = 2000;  // wait after scrolling back to top

/**
 * Slowly scroll to bottom, then back to top. Triggers lazy load + scroll animations.
 */
async function scrollThroughPage(page) {
  await page.evaluate(async (stepPx, stepMs) => {
    const el = document.documentElement || document.body;
    if (!el) return;
    const scrollHeight = Math.max(el.scrollHeight, document.body ? document.body.scrollHeight : 0);
    const max = Math.max(0, scrollHeight - window.innerHeight);
    let y = 0;
    while (y < max) {
      y = Math.min(y + stepPx, max);
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, stepMs));
    }
    while (y > 0) {
      y = Math.max(0, y - stepPx);
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, stepMs));
    }
    window.scrollTo(0, 0);
  }, SCROLL_STEP_PX, SCROLL_STEP_MS);
}

/**
 * Wait for animations + trigger lazy load, then capture desktop and mobile screenshots.
 * @param {import('puppeteer').Page} page
 * @param {string} slug - used for filenames
 * @param {string} screensDir - absolute path to images/screens
 * @returns {{ fullpagedesktop: string, fullpagemobile: string }} relative paths
 */
async function captureScreenshotsWithAnimationWait(page, slug, screensDir) {
  const desktopFile = path.join(screensDir, `${slug}.jpg`);
  const mobileFile = path.join(screensDir, `${slug}-mobile.jpg`);

  // --- Desktop ---
  await page.setViewport(DESKTOP_VIEWPORT);
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise((r) => setTimeout(r, INITIAL_WAIT_MS));
  await scrollThroughPage(page);
  await new Promise((r) => setTimeout(r, SETTLE_AFTER_SCROLL_MS));
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise((r) => setTimeout(r, 300));
  await page.screenshot({ path: desktopFile, type: "jpeg", quality: 90, fullPage: true });

  // --- Mobile ---
  await page.setViewport(MOBILE_VIEWPORT);
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise((r) => setTimeout(r, INITIAL_WAIT_MS));
  await scrollThroughPage(page);
  await new Promise((r) => setTimeout(r, SETTLE_AFTER_SCROLL_MS));
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise((r) => setTimeout(r, 300));
  await page.screenshot({ path: mobileFile, type: "jpeg", quality: 90, fullPage: true });

  return {
    fullpagedesktop: `images/screens/${slug}.jpg`,
    fullpagemobile: `images/screens/${slug}-mobile.jpg`,
  };
}

module.exports = {
  captureScreenshotsWithAnimationWait,
  DESKTOP_VIEWPORT,
  MOBILE_VIEWPORT,
};
