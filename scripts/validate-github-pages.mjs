import { access, readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const docs = path.join(root, "docs");
const required = [
  "index.html",
  "404.html",
  ".nojekyll",
  "rss.xml",
  "rss.xsl",
  "about/index.html",
  "manus-routes.json",
  "post/30-ai-agent-projects-interactive-atlas/index.html",
  "assets/media/thirty-agent-architectures.jpg",
  "assets/media/agent-atlas/LICENSE-Fareed-Khan.txt",
  "assets/media/agent-atlas/SOURCE-ATTRIBUTION.md",
  "post/10-free-developer-tools-worth-trying/index.html",
  "assets/media/free-developer-tools.jpg",
  "post/10-github-repositories-for-a-smarter-ai-workflow/index.html",
  "assets/media/github-ai-toolkit.jpg",
  "post/the-ai-advantage-learning-ai-for-todays-workforce/index.html",
  "post/beyond-the-resume-build-a-living-digital-portfolio/index.html",
  "post/the-hidden-cost-of-the-hiring-treadmill/index.html",
  "assets/media/skillsphere-digital-portfolio.jpg",
  "assets/media/skillsphere-upskilling.jpg",
  "assets/media/skillsphere-ai-advantage.jpg",
  "assets/media/skillsphere-portfolio-preview.png",
  "assets/media/skillsphere-signature.png",
  "post/the-real-cost-of-a-click-understanding-data-centers/index.html",
  "post/how-to-let-ai-write-excel-formulas-for-you/index.html",
  "post/working-with-excel-data-without-formulas/index.html",
  "post/git-is-a-time-machine-not-a-backup-button/index.html",
  "post/terminal-workflow-hacks-for-developers/index.html",
  "post/ai-agents-from-chat-to-action/index.html",
  "post/personal-data-private-by-design/index.html",
  "post/spatial-computing-beyond-headsets/index.html",
  "post/human-checklist-before-adopting-ai/index.html",
  "post/signals-that-a-tech-trend-will-stick/index.html",
  "post/quiet-reinvention-of-search/index.html",
  "assets/downloads/dr-vicki-excel-ai-checklist.xlsx",
  "assets/downloads/dr-vicki-excel-ai-prompt-pack.zip",
  "assets/downloads/excel-ai-prompts/01-spot-trends-and-assess-risk.txt",
  "assets/downloads/excel-ai-prompts/02-turn-findings-into-action.txt",
  "assets/downloads/excel-ai-prompts/03-build-a-reusable-routine.txt",
  "assets/downloads/dr-vicki-excel-formula-practice.xlsx",
  "assets/downloads/dr-vicki-excel-formula-prompt-pack.zip",
  "assets/downloads/excel-formula-prompts/01-translate-goal-to-formula.txt",
  "assets/downloads/excel-formula-prompts/02-stress-test-edge-cases.txt",
  "assets/downloads/excel-formula-prompts/03-build-reusable-formula-library.txt",
];
const errors = [];

for (const file of required) {
  try {
    await access(path.join(docs, file));
  } catch {
    errors.push(`Missing docs/${file}`);
  }
}

const indexHtml = await readFile(path.join(docs, "index.html"), "utf8");
const fallbackHtml = await readFile(path.join(docs, "404.html"), "utf8");
const guide = await readFile(path.join(root, "GITHUB_PAGES.md"), "utf8");
const rssXml = await readFile(path.join(docs, "rss.xml"), "utf8");
const rssXsl = await readFile(path.join(docs, "rss.xsl"), "utf8");
const media = await readdir(path.join(docs, "assets", "media"));
const bundlePath = indexHtml.match(/src="\/dr-vickis-tech-talk\/(assets\/index-[^"]+\.js)"/)?.[1];
const bundle = bundlePath ? await readFile(path.join(docs, bundlePath), "utf8") : "";

if (!indexHtml.includes("/dr-vickis-tech-talk/assets/")) errors.push("index.html is missing the project-aware asset base");
if (!fallbackHtml.includes("/dr-vickis-tech-talk/assets/")) errors.push("404.html is missing the project-aware asset base");
if (indexHtml.includes("/manus-storage/")) errors.push("index.html still references Manus-only storage");
if (fallbackHtml.includes("/manus-storage/")) errors.push("404.html still references Manus-only storage");
if (media.filter((file) => file.endsWith(".jpg")).length !== 15) errors.push("Expected fifteen optimized cover images");
const agentAtlasSlug = "30-ai-agent-projects-interactive-atlas";
if (!bundle.includes(agentAtlasSlug) || !rssXml.includes(agentAtlasSlug)) errors.push("Missing interactive AI-agent article in site or RSS");
if (!bundle.includes("ad3c4eff6407") || !bundle.includes("FareedKhan-dev/thirty-agents")) errors.push("AI-agent article is missing original source attribution");
if (!bundle.includes("agent-atlas") || !bundle.includes("Enlarge diagram")) errors.push("Production bundle is missing the interactive diagram explorer");
const atlasMedia = await readdir(path.join(docs, "assets", "media", "agent-atlas"));
if (atlasMedia.filter((file) => file.endsWith(".mp4")).length !== 30) errors.push("Expected thirty source architecture videos");
if (atlasMedia.filter((file) => file.endsWith(".jpg")).length !== 30) errors.push("Expected thirty completed source diagram posters");
for (let number = 1; number <= 30; number += 1) {
  const prefix = `${String(number).padStart(2, "0")}-`;
  const video = atlasMedia.find((file) => file.startsWith(prefix) && file.endsWith(".mp4"));
  if (!video || !atlasMedia.includes(video.replace(/\.mp4$/, ".jpg"))) errors.push(`Missing paired source media for chapter ${number}`);
}
const atlasLicense = await readFile(path.join(docs, "assets", "media", "agent-atlas", "LICENSE-Fareed-Khan.txt"), "utf8");
if (!atlasLicense.includes("Copyright (c) 2026 Fareed Khan") || !atlasLicense.includes("Permission is hereby granted")) errors.push("Copied source media is missing its MIT notice");
const developerToolsSlug = "10-free-developer-tools-worth-trying";
if (!bundle.includes(developerToolsSlug) || !rssXml.includes(developerToolsSlug)) errors.push("Missing developer-tools post in site or RSS");
if (!bundle.includes("77f84d3b52ca")) errors.push("Developer-tools post is missing its Medium inspiration link");
const repositorySlug = "10-github-repositories-for-a-smarter-ai-workflow";
if (!bundle.includes(repositorySlug) || !rssXml.includes(repositorySlug)) errors.push("Missing repository post in site or RSS");
if ((rssXml.match(/<item>/g) ?? []).length !== 14) errors.push("Expected fourteen RSS items");
if (!bundle.includes("a7c5bbca840f")) errors.push("Repository post is missing its Medium inspiration link");
const manifest = JSON.parse(await readFile(path.join(docs, "manus-routes.json"), "utf8"));
if (!manifest.routes.some((route) => route.path === "/post/:slug")) errors.push("Route manifest is missing article routes");
for (const slug of ["the-ai-advantage-learning-ai-for-todays-workforce", "beyond-the-resume-build-a-living-digital-portfolio", "the-hidden-cost-of-the-hiring-treadmill"]) {
  if (!bundle.includes(slug) || !rssXml.includes(slug)) errors.push(`Missing imported post in site or RSS: ${slug}`);
}
if (!guide.includes("DrVicki/dr-vickis-tech-talk")) errors.push("Deployment guide has the wrong repository");
if (!guide.includes("main") || !guide.includes("/docs")) errors.push("Deployment guide is missing branch-based Pages settings");
if (!bundle.includes("formula-challenge")) errors.push("Production bundle is missing the public formula challenge");
if (!bundle.includes("Copy formula") || !bundle.includes("Copy prompt")) errors.push("Production bundle is missing formula or prompt copy controls");
if (!bundle.includes("api.github.com/repos/DrVicki/dr-vickis-tech-talk/issues")) errors.push("Production bundle is missing the public solution feed");
if (!bundle.includes("Have a tech question? Send it my way.") || !bundle.includes("mailto:vicki.bealman@devry.edu")) errors.push("Production bundle is missing the public Contact Me section");
if (!bundle.includes("https://myskillsphere.com/") || !bundle.includes("SkillSphere Workforce Skills Development") || !bundle.includes("Visit SkillSphere")) errors.push("Production bundle is missing the SkillSphere workforce learning callout or footer link");
if (!rssXml.includes('<?xml-stylesheet type="text/xsl" href="rss.xsl?v=reader-toolkit"?>')) errors.push("RSS feed is missing its versioned browser stylesheet");
if (!rssXsl.includes("This is an RSS feed") || !rssXsl.includes('<xsl:for-each select="item">')) errors.push("RSS stylesheet is missing the feed explanation or article renderer");
if (!rssXsl.includes("Subscribe in Feedly") || !rssXsl.includes("feedly.com/i/subscription/feed/")) errors.push("RSS stylesheet is missing the Feedly subscription button");
if (!rssXsl.includes("Subscribe in Inoreader") || !rssXsl.includes("inoreader.com/?add_feed=")) errors.push("RSS stylesheet is missing the Inoreader subscription button");
if (!rssXsl.includes("drvickitechtalk.org%2Frss.xml")) errors.push("RSS reader buttons are missing the canonical feed URL");
if (!rssXsl.includes("RSS in three easy steps") || !rssXsl.includes("Choose a reader") || !rssXsl.includes("Subscribe once") || !rssXsl.includes("Read on your terms")) errors.push("RSS stylesheet is missing the three-step beginner guide");
if (!rssXsl.includes("RSS is different from an email newsletter")) errors.push("RSS beginner guide is missing the newsletter distinction");
if (!rssXsl.includes('id="copy-feed-url"') || !rssXsl.includes("navigator.clipboard.writeText") || !rssXsl.includes("legacyCopy")) errors.push("RSS stylesheet is missing the copy-feed interaction or fallback");
if (!rssXsl.includes('role="status"') || !rssXsl.includes("Feed URL copied to your clipboard")) errors.push("RSS copy interaction is missing accessible success feedback");
if (!rssXsl.includes("feedly.com/news-reader") || !rssXsl.includes("inoreader.com/") || !rssXsl.includes("netnewswire.com/")) errors.push("RSS guide is missing one or more official reader links");
if (!rssXsl.includes("What is XML?") || !rssXsl.includes("What is an aggregator?") || !rssXsl.includes("Does “subscribe” mean I have to pay?")) errors.push("RSS page is missing the beginner terminology FAQ");
if (!rssXsl.includes("Have a question for Dr. Vicki?") || !rssXsl.includes("mailto:vicki.bealman@devry.edu")) errors.push("RSS page is missing the reader contact panel");

try {
  await access(path.join(docs, "__manus__"));
  errors.push("docs/ contains a Manus-only development directory");
} catch {
  // Expected: Pages output should not include the development collector.
}

if (errors.length) {
  console.error(errors.map((error) => `- ${error}`).join("\n"));
  process.exit(1);
}

console.log("GitHub Pages validation passed.");
