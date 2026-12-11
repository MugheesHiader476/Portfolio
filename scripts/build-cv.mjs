// Builds public/Mughees_Hiader_CV.pdf from src/app/data/portfolio.ts, so the CV
// and the website always list the same projects, roles, links and skills.
//
//   npm run cv                      (uses google-chrome on PATH)
//   CHROME_PATH=/path/to/chrome npm run cv
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createServer } from "vite";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const output = path.join(root, "public", "Mughees_Hiader_CV.pdf");
const chrome = process.env.CHROME_PATH || "google-chrome";

const summary =
  "Software Engineering student at FAST–NUCES Islamabad focused on AI engineering and practical intelligent systems. " +
  "Builds retrieval systems with hybrid search over pgvector, cited answers and evaluation sets to measure them. " +
  "Hands-on LLM fine-tuning experience: trained a QLoRA adapter on Qwen2.5 for Ideon's scorer, evaluated it against the base and a hosted model, and served it in Kubernetes. " +
  "Also builds computer vision apps, sensor-based ML such as a water leak detector, and full-stack software from FastAPI and Next.js to React Native.";

const headline = ["AI/ML Engineer", "RAG & LLM Applications", "Fine-tuning", "Computer Vision"];

const categoryTitles = {
  "AI & LLMs": "AI & LLM projects",
  "Computer Vision": "Computer vision projects",
  "ML & IoT": "Machine learning & IoT projects",
  "Full-stack": "Full-stack projects",
  Systems: "Systems projects",
};

const escape = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

const shortUrl = (url) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");
const link = (url, text = shortUrl(url)) =>
  `<a href="${escape(url)}">${escape(text)}</a>`;

function projectLinks(project) {
  const links = [];
  if (project.repo) links.push(link(project.repo));
  if (project.live) links.push(link(project.live, "Live demo"));
  if (project.privateRepo) links.push("<span>Private repository</span>");
  if (project.notOnGithub) links.push("<span>Source not published</span>");
  return links.join(" · ");
}

function renderProject(project) {
  const status = [
    project.partOf ? `Part of ${project.partOf}` : "",
    project.inProgress ? "In development" : "",
  ].filter(Boolean);
  return `
    <article class="project">
      <div class="project-head">
        <h3>${escape(project.title)} <span class="subtitle">– ${escape(project.subtitle)}</span>${
          status.length ? ` <span class="status">${escape(status.join(" · "))}</span>` : ""
        }</h3>
        <span class="links">${projectLinks(project)}</span>
      </div>
      <p class="meta"><span class="role">${escape(project.role)}</span> | ${escape(project.tech.join(" · "))}</p>
      <ul>${project.cv.map((line) => `<li>${escape(line)}</li>`).join("")}</ul>
    </article>`;
}

function renderHtml(data) {
  const { profile, projects, additionalProjects, skillGroups, coursework, education, communityWork } = data;
  const categories = [...new Set(projects.map((project) => project.category))];
  const projectSections = categories
    .map(
      (category) => `
    <section>
      <h2>${escape(categoryTitles[category] ?? category)}</h2>
      ${projects.filter((project) => project.category === category).map(renderProject).join("")}
    </section>`,
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>${escape(profile.name)} – CV</title>
<style>
  @page { size: Letter; margin: 0.45in 0.55in; }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: Arial, Helvetica, sans-serif; font-size: 8.6pt; line-height: 1.38; color: #1f2933; }
  a { color: #1e6a95; text-decoration: none; }
  h1 { margin: 0; font-size: 22pt; letter-spacing: 0.01em; color: #17202a; }
  .headline { margin: 3px 0 2px; font-size: 10pt; font-weight: bold; color: #1e6a95; }
  .contact { color: #52606d; font-size: 8.4pt; }
  h2 { margin: 11px 0 5px; padding-bottom: 2px; border-bottom: 1.4px solid #1e6a95; font-size: 10pt; text-transform: uppercase; letter-spacing: 0.04em; color: #17202a; break-after: avoid; }
  p { margin: 0; }
  .project { margin-bottom: 6px; break-inside: avoid; }
  .project-head { display: flex; justify-content: space-between; align-items: baseline; gap: 10px; }
  h3 { margin: 0; font-size: 9.2pt; color: #17202a; }
  .subtitle { font-weight: normal; color: #3e4c59; }
  .status { margin-left: 4px; padding: 0 5px; border: 0.8px solid #9fb3c8; border-radius: 6px; font-size: 7pt; font-weight: normal; color: #486581; white-space: nowrap; }
  .links { flex: none; font-size: 7.8pt; color: #627d98; text-align: right; }
  .meta { font-size: 7.9pt; color: #52606d; }
  .role { font-style: italic; color: #334e68; }
  ul { margin: 1px 0 0; padding-left: 13px; }
  li { margin: 0; }
  .skills p, .education p { margin-bottom: 1.5px; }
  .more { column-count: 2; column-gap: 18px; }
  .more p { break-inside: avoid; margin-bottom: 4px; }
  .more .tech { color: #627d98; }
</style>
</head>
<body>
  <header>
    <h1>${escape(profile.name.toUpperCase())}</h1>
    <p class="headline">${headline.map(escape).join(" &nbsp;|&nbsp; ")}</p>
    <p class="contact">
      ${link(`mailto:${profile.email}`, profile.email)} &nbsp;|&nbsp;
      GitHub: ${link(profile.github)} &nbsp;|&nbsp;
      Portfolio: ${link(profile.website)} &nbsp;|&nbsp; ${escape(profile.location)}
    </p>
  </header>

  <section>
    <h2>Professional summary</h2>
    <p>${escape(summary)}</p>
  </section>

  <section class="education">
    <h2>Education</h2>
    <p><strong>${escape(education.degree)}</strong> &nbsp;<span class="meta">${escape(education.date)}</span></p>
    <p class="meta">${escape(education.institutionFull)} (${escape(education.institution)})</p>
    <p><strong>Coursework:</strong> ${escape(coursework.join(", "))}.</p>
  </section>

  <section class="skills">
    <h2>Technical skills</h2>
    ${skillGroups
      .map((group) => `<p><strong>${escape(group.title)}:</strong> ${escape(group.skills.join(", "))}</p>`)
      .join("")}
  </section>

  ${projectSections}

  <section>
    <h2>More projects</h2>
    <div class="more">
      ${additionalProjects
        .map(
          (project) => `<p><strong>${escape(project.title)}</strong> <span class="tech">(${escape(project.tech)})</span>: ${escape(project.description)}${
            project.repo ? ` ${link(project.repo)}` : ""
          }</p>`,
        )
        .join("")}
    </div>
  </section>

  <section class="project">
    <h2>Community-based work</h2>
    <h3>${escape(communityWork.place)} – ${escape(communityWork.title)} <span class="subtitle">| ${escape(communityWork.label.split("·").pop().trim())}, FAST–NUCES</span></h3>
    <p>${escape(communityWork.description)}</p>
  </section>

</body>
</html>`;
}

const server = await createServer({
  root,
  logLevel: "error",
  server: { middlewareMode: true },
  appType: "custom",
  // Only one data module is loaded; skip the browser dependency scan.
  optimizeDeps: { noDiscovery: true, include: [] },
});
const workdir = mkdtempSync(path.join(tmpdir(), "cv-"));
try {
  const data = await server.ssrLoadModule("/src/app/data/portfolio.ts");
  const htmlPath = path.join(workdir, "cv.html");
  writeFileSync(htmlPath, renderHtml(data));
  execFileSync(
    chrome,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-pdf-header-footer",
      `--user-data-dir=${path.join(workdir, "profile")}`,
      `--print-to-pdf=${output}`,
      pathToFileURL(htmlPath).href,
    ],
    { stdio: "ignore", timeout: 60_000 },
  );
  if (process.env.CV_KEEP_HTML) writeFileSync(process.env.CV_KEEP_HTML, renderHtml(data));
  console.log(`Wrote ${path.relative(root, output)}`);
} finally {
  await server.close();
  rmSync(workdir, { recursive: true, force: true });
}
