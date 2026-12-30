# Learning editorial publishing review

**Status:** first-party, public but noindex review only. No production /learning/ or sitemap changes are in this sandbox PR. No tracking runs in this preview. The Beyond Work mirror exists only to review the unchanged tile photograph and wording with the new link.

## Add a lesson
1. Add the original, edited semantic HTML fragment to content/ and original optimized imagery to assets/.
2. Add the lesson to catalog.json with unique slug, title, category, description, author, art paths and alt text, and chapters matching IDs in the fragment. The build calculates reading time, outputs the catalog grid and metadata, adds category filtering only when useful, and creates previous/next links only for actual catalog entries in catalog order.
3. Run `node build.mjs` and commit both sources and generated site pages. Review content, links, alt text, source accuracy and actual desktop/mobile/tablet rendering. No dependencies or build service are needed.

## Approved release procedure
After explicit owner approval, set datePublished to the actual publication date. Use `node build.mjs --production --out=STAGING_DIRECTORY` to generate production files: indexable pages, canonical and social metadata at /learning/, structured data, and production navigation. Preview remains noindex. Copy only the staged Learning directory to /learning/ via a separate scoped PR, change the existing Learning tile in root index.html from button to link to /learning/ (preserving its photograph, text, class and existing event), and add the two real URLs to sitemap.xml. Do not copy the sandbox-only Beyond Work mirror. Existing shared CSS, JS, header/footer, privacy, ads.txt, AdSense and unrelated content remain unchanged. The script uses the existing GoatCounter provider only on live production Learning paths. After release, verify Pages and then remove the sandbox in a separate PR.

Image note: original AI-generated editorial art, not archival or documentary photographs. WebP illustrations; social artwork is 1200 × 630 JPEG. The conceptual chart contains no empirical data.
