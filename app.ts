type CaseStudy = { label: string; title: string; summary: string; sections: { heading: string; text: string }[] };
const cases: Record<string, CaseStudy> = {
  research: { label: "MITACS GLOBALINK · RESEARCH INTERN", title: "AI-powered vulnerability detection", summary: "An applied AI research internship at Bishop's University, exploring the detection and categorization of vulnerable C/C++ functions.", sections: [
    { heading: "The problem", text: "Source-code vulnerabilities can be difficult to identify manually. The research investigated how learning-based techniques could support detection, CWE classification and identification of relevant lines." },
    { heading: "My contribution", text: "Developed and tested an approach using deep learning, reinforcement learning and language-model explanations; built an Angular interface and FastAPI service to present analysis results." },
    { heading: "What I learned", text: "Connecting research experimentation to a usable interface requires careful documentation, reproducible evaluation and clear communication of findings. The code illustration on the homepage is an example, not a screenshot of the actual system." }
  ] },
  devops: { label: "ARTIBEDDED · DEVSECOPS INTERN", title: "DevSecOps automation", summary: "A summer internship in Sfax, Tunisia, focused on automating engineering workflows and reducing manual setup.", sections: [
    { heading: "The challenge", text: "Development environments need to be consistent, and repeatable builds and tests help teams detect issues early." },
    { heading: "My contribution", text: "Containerized development environments with Docker and automated build and test processes with GitLab CI/CD and Bash. The pipeline diagram illustrates the general workflow." },
    { heading: "Engineering practices", text: "Reusable environments, version-controlled automation and integrated validation formed the practical foundation of my DevSecOps experience." }
  ] },
  web: { label: "FLESK CONSULTING · WEB DEVELOPMENT INTERN", title: "Role-based web platform", summary: "A full-stack internship project using Angular and .NET Core for an application with authenticated access.", sections: [
    { heading: "The challenge", text: "Develop a web application with a clear separation between presentation, backend logic and access management." },
    { heading: "My contribution", text: "Worked on Angular application features, REST API integration, authentication and role-based access control with .NET Core." },
    { heading: "Engineering practices", text: "The project connected frontend development to backend APIs and introduced practical considerations around user authorization and application architecture." }
  ] },
  ci: { label: "ACADEMIC PROJECT · 2026", title: "Secure CI quality gates", summary: "A course assignment demonstrating automated quality and security checks for a pricing application with GitHub Actions.", sections: [
    { heading: "The challenge", text: "Design a CI workflow that demonstrates both a passing baseline and the detection of deliberately introduced failures." },
    { heading: "My contribution", text: "Configured unit tests, linting with Ruff, dependency auditing with pip-audit, coverage and test-report artifacts. Collected evidence from passing and failing workflow runs." },
    { heading: "Validation", text: "The demonstration included a deliberately incorrect surcharge and a lint failure. Repository access is private; no course materials or protected code are published here." }
  ] },
  network: { label: "BISHOP'S UNIVERSITY · TEACHING", title: "Practical network engineering", summary: "Hands-on support and assessment for undergraduate networking and cybersecurity coursework.", sections: [
    { heading: "Learning objectives", text: "Help students connect concepts such as IP addressing, subnetting, routing and troubleshooting to practical network behavior." },
    { heading: "My contribution", text: "Supported labs using Packet Tracer and GNS3, assessed coursework and prepared solutions with constructive feedback." },
    { heading: "Teaching approach", text: "Encourage methodical troubleshooting, clear technical reasoning and verification rather than memorizing commands. The topology graphic is illustrative." }
  ] }
};
const one = <T extends Element>(s: string) => document.querySelector<T>(s);
const all = <T extends Element>(s: string) => [...document.querySelectorAll<T>(s)];
const theme = one<HTMLButtonElement>(".theme");
function applyTheme(value: string) {
  document.documentElement.dataset.theme = value;
  if (theme) { theme.textContent = value === "dark" ? "☀" : "☾"; theme.setAttribute("aria-label", value === "dark" ? "Switch to light theme" : "Switch to dark theme"); }
}
try { applyTheme(localStorage.getItem("rh-theme") === "light" ? "light" : "dark"); } catch { applyTheme("dark"); }
theme?.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(next); try { localStorage.setItem("rh-theme", next); } catch {}
});
const menu = one<HTMLButtonElement>(".menu-button"), links = one<HTMLElement>("#navlinks");
function closeMenu() { links?.classList.remove("open"); menu?.setAttribute("aria-expanded", "false"); }
menu?.addEventListener("click", () => { const open = links?.classList.toggle("open"); menu.setAttribute("aria-expanded", String(Boolean(open))); });
all<HTMLAnchorElement>("#navlinks a").forEach(a => a.addEventListener("click", closeMenu));
window.addEventListener("resize", () => { if (window.innerWidth > 700) closeMenu(); });
all<HTMLButtonElement>("[data-filter]").forEach(btn => btn.addEventListener("click", () => {
  const category = btn.dataset.filter;
  all<HTMLButtonElement>("[data-filter]").forEach(b => b.setAttribute("aria-pressed", String(b === btn)));
  all<HTMLElement>(".project").forEach(card => { card.hidden = category !== "all" && !card.dataset.category?.split(" ").includes(category ?? ""); });
}));
const dialog = one<HTMLDialogElement>("#case-dialog");
let opener: HTMLButtonElement | null = null;
all<HTMLButtonElement>("[data-project]").forEach(btn => btn.addEventListener("click", () => {
  const item = cases[btn.dataset.project ?? ""];
  if (!item || !dialog) return;
  const label = one<HTMLElement>("#case-label"), title = one<HTMLElement>("#case-title"), summary = one<HTMLElement>("#case-summary"), content = one<HTMLElement>("#case-content");
  if (!label || !title || !summary || !content) return;
  label.textContent = item.label; title.textContent = item.title; summary.textContent = item.summary;
  content.replaceChildren(...item.sections.map(s => { const el = document.createElement("section"), h = document.createElement("h3"), p = document.createElement("p"); h.textContent = s.heading; p.textContent = s.text; el.append(h,p); return el; }));
  opener = btn; dialog.showModal();
}));
all<HTMLButtonElement>(".dialog-close,.dialog-close-bottom").forEach(btn => btn.addEventListener("click", () => dialog?.close()));
dialog?.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
dialog?.addEventListener("close", () => opener?.focus());
one<HTMLButtonElement>(".copy-email")?.addEventListener("click", async event => {
  const email = (event.currentTarget as HTMLButtonElement).dataset.email ?? "";
  const status = one<HTMLElement>(".copy-status");
  if (!status) return;
  try { await navigator.clipboard.writeText(email); status.textContent = "Email address copied."; }
  catch { status.textContent = "Copy unavailable. Select the email address above or use the email button."; }
});
