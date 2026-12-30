# Learning editorial publishing

The Learning library is an original editorial collection of articles, notes, mental models and practical lessons, published at https://behshad.com/learning/.

## Add a lesson

1. Add the edited, accessible HTML fragment to content/ and optimized original artwork to assets/. Do not add unfinished or fictitious entries to the public catalog.
2. Add the lesson to catalog.json with a unique slug, title, category, description, author, artwork paths, alt text, actual approved publication date, and chapter IDs matching the content. The build calculates reading time, generates static catalog and article pages, and adds category controls and previous/next links when applicable.
3. Run `node learning/build.mjs` from the repository root. Commit sources and generated pages together. Review the exact content, linked sources, alt text, art cropping and responsive behavior in a first-party review sandbox before publishing.
4. Add the actual approved production URLs to the root sitemap.xml. Use a scoped PR and preserve the shared website header, footer, analytics, privacy and security settings. Verify Pages deployment and live desktop/mobile/tablet behavior; remove obsolete sandboxes separately.

The production builder defaults to indexable production pages when run from this learning/ directory. Sandbox copies must be explicitly prepared separately and kept noindex with analytics disabled. No external dependencies are needed. Only the existing GoatCounter provider is used on live production Learning paths.

Image note: original AI-generated editorial art, not archival or documentary photographs. WebP illustrations; social artwork is a 1200 × 630 JPEG. The conceptual chart contains no empirical data.
