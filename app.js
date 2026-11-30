"use strict";

const storageKey = "jobdesk.jobs.v1";
const sampleUrl = new URL("./sample-job.html", location.href).href;
const sampleJob = {
  kind: "sample",
  url: sampleUrl,
  title: "Product Designer",
  company: "Studio North",
  location: "Remote · Full-time",
  description: "Work with a small product team to make everyday tools easier to use. Partner with research and engineering to prototype, test, and ship thoughtful web experiences.",
  notes: ""
};

const element = (id) => document.getElementById(id);
const addForm = element("add-form");
const urlInput = element("job-url");
const addMessage = element("add-message");
const searchInput = element("job-search");
const list = element("job-list");
const count = element("job-count");
const previewHeading = element("preview-heading");
const original = element("original-link");
const websiteView = element("website-view");
const detailsView = element("details-view");
const websiteTab = element("show-website");
const detailsTab = element("show-details");
const aiTab = element("show-ai");
const aiView = element("ai-view");
const frameHost = element("frame-host");
const frameToggle = element("toggle-frame");
const dialog = element("edit-dialog");
const editForm = element("edit-form");
const removeConfirm = element("remove-confirm");
const editButton = element("edit-job");
const editFields = {
  title: element("edit-title"),
  company: element("edit-company"),
  location: element("edit-location"),
  description: element("edit-description"),
  notes: element("edit-notes")
};

let jobs = loadJobs();
let selected = null;
let editing = null;
let view = "details";
let framedJob = null;
let embedRequested = false;

function parseJobUrl(value) {
  const text = value.trim();
  if (!text || /\s/.test(text) || text.includes("\\")) return null;
  const withProtocol = /^[a-z][a-z\d+.-]*:/i.test(text) ? text : `https://${text}`;
  if (!/^https?:\/\/[^/]/i.test(withProtocol)) return null;

  try {
    const url = new URL(withProtocol);
    if (!url.hostname.includes(".") || url.username || url.password) return null;
    return url;
  } catch {
    return null;
  }
}

function warnStorage() {
  element("local-badge").classList.add("temporary");
  element("local-label").textContent = t("Changes may not persist");
  element("storage-note").textContent = t("Browser storage is unavailable or full. Changes may not survive a reload.");
}

function loadJobs() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
    if (!Array.isArray(saved)) return [];
    const seen = new Set();

    return saved.flatMap((job) => {
      if (!job || typeof job.url !== "string") return [];
      const kind = job.kind === "sample" ? "sample" : "link";
      const url = kind === "sample" ? sampleUrl : parseJobUrl(job.url)?.href;
      if (!url || seen.has(url)) return [];
      seen.add(url);

      return [{
        kind,
        url,
        title: typeof job.title === "string" ? job.title : "",
        company: typeof job.company === "string" ? job.company : "",
        location: typeof job.location === "string" ? job.location : "",
        description: typeof job.description === "string" ? job.description : kind === "sample" ? sampleJob.description : "",
        bilingual: sanitizeBilingual(job.bilingual),
        notes: typeof job.notes === "string" ? job.notes : "",
        addedAt: typeof job.addedAt === "number" ? job.addedAt : null
      }];
    });
  } catch {
    warnStorage();
    return [];
  }
}

function saveJobs() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(jobs));
    element("local-badge").classList.remove("temporary");
    element("local-label").textContent = t("Saved on this device");
    element("storage-note").textContent = t("Links and notes stay in this browser.");
    return true;
  } catch {
    warnStorage();
    return false;
  }
}

function domain(job) {
  return job.kind === "sample" ? t("Sample posting") : new URL(job.url).hostname.replace(/^www\./i, "");
}

function displayTitle(job) {
  if (job.title) return job.title;
  const slug = new URL(job.url).pathname.split("/").filter(Boolean).at(-1) ?? "";
  try {
    const words = decodeURIComponent(slug)
      .replace(/\.(html?|aspx?)$/i, "")
      .replace(/^(?:\d{4,}[-_])+|(?:[-_]\d{4,})+$/g, "")
      .split(/[-_ ]+/);
    if (words.length > 1 && words.length <= 12 && words.every((word) => /^\p{L}[\p{L}\p{N}+.&]*$/u.test(word))) {
      return words.map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
    }
  } catch {
    return t("Job on {domain}", { domain: domain(job) });
  }
  return t("Job on {domain}", { domain: domain(job) });
}

function node(tag, className, text) {
  const part = document.createElement(tag);
  if (className) part.className = className;
  if (text !== undefined) part.textContent = text;
  return part;
}

function icon(name) {
  const svgNamespace = "http://www.w3.org/2000/svg";
  const graphic = document.createElementNS(svgNamespace, "svg");
  const use = document.createElementNS(svgNamespace, "use");
  graphic.setAttribute("class", "icon");
  graphic.setAttribute("aria-hidden", "true");
  use.setAttribute("href", `#${name}`);
  graphic.append(use);
  return graphic;
}

function renderList() {
  const query = searchInput.value.trim().toLowerCase();
  const matches = jobs.filter((job) =>
    [displayTitle(job), job.company, job.location, domain(job), job.url, ...Object.values(job.bilingual ?? {}).flatMap((entry) => entry.rows.flatMap((row) => [row.label, row.original, row.translated]))].some((value) => value.toLowerCase().includes(query))
  );
  const currentFocus = document.activeElement?.closest(".job-item")?.dataset.url;
  const entries = document.createDocumentFragment();
  let focusTarget;

  for (const job of matches) {
    const item = node("li");
    const button = node("button", "job-item");
    const tile = node("span", "small-tile");
    const text = node("span", "item-text");
    button.type = "button";
    button.dataset.url = job.url;
    button.title = job.url;
    if (job === selected) button.setAttribute("aria-current", "true");
    tile.append(icon(job.kind === "sample" ? "case" : "globe"));
    text.append(node("strong", "", displayTitle(job)), node("small", "", [job.company, domain(job)].filter(Boolean).join(" · ")));
    button.append(tile, text, icon("chevron"));
    item.append(button);
    entries.append(item);
    if (currentFocus === job.url) focusTarget = button;
  }

  list.replaceChildren(entries);
  focusTarget?.focus({ preventScroll: true });
  count.textContent = jobs.length;
  count.setAttribute("aria-label", t("{count} saved jobs", { count: jobs.length }));
  element("list-empty").hidden = matches.length > 0;
  element("list-title").textContent = t(jobs.length ? "No matches" : "No saved jobs yet");
  element("list-copy").textContent = t(jobs.length ? "Try a different title, company, or link." : "Your saved links will appear here.");
}

function renderDetails(job) {
  const details = node("dl", "detail-grid");
  const date = new Date(job.addedAt);
  const values = [
    ["Company", job.company || t("Not added")],
    ["Location", job.location || t("Not added")],
    ["Saved", job.addedAt && !Number.isNaN(date.valueOf()) ? date.toLocaleDateString(currentLanguage, { dateStyle: "medium" }) : t("Unknown")],
    ["Source", domain(job)]
  ];

  for (const [label, value] of values) {
    const group = node("div");
    group.append(node("dt", "", t(label)), node("dd", "", value));
    details.append(group);
  }

  const linkGroup = node("div", "detail-wide");
  const linkValue = node("dd");
  const source = node("a", "", job.kind === "sample" ? t("Open sample posting") : job.url);
  source.href = job.url;
  source.target = "_blank";
  source.rel = "noopener noreferrer";
  linkValue.append(source);
  linkGroup.append(node("dt", "", t("Job link")), linkValue);
  details.append(linkGroup);

  const description = node("section", "notes-block description-block");
  description.append(node("h4", "", t("Job description")));
  if (job.description) {
    description.append(node("p", "", job.description));
  } else {
    const fromSource = source.cloneNode();
    fromSource.className = "button secondary";
    fromSource.append(t("Open original"), icon("arrow-up"));
    const addDescription = node("button", "button primary");
    addDescription.type = "button";
    addDescription.append(icon("edit"), t("Add job description"));
    addDescription.addEventListener("click", () => openEditor("description", addDescription));
    const actions = node("div", "posting-actions");
    actions.append(fromSource, addDescription);
    description.append(node("p", "notes-placeholder", t("No description saved. Open the original posting and paste its text here, even if the site blocks previews.")), actions);
  }

  const notes = node("section", "notes-block");
  notes.append(node("h4", "", t("Personal notes")), node("p", job.notes ? "" : "notes-placeholder", job.notes || t("No notes yet.")));
  const bilingual = node("section", "bilingual-section");
  const translated = job.bilingual?.[currentLanguage];
  if (translated) {
    const table = node("table", "bilingual-table");
    table.append(node("caption", "", t("Bilingual job details")));
    const header = node("tr");
    for (const label of [t("Field"), t("Original"), t("Translation ({language})", { language: languageNames[currentLanguage] })]) {
      const cell = node("th", "", label);
      cell.scope = "col";
      header.append(cell);
    }
    const head = node("thead");
    head.append(header);
    const body = node("tbody");
    for (const row of translated.rows) {
      const line = node("tr");
      const label = node("th", "", row.label);
      label.scope = "row";
      const originalText = node("td", "", row.original);
      if (translated.sourceLanguage) originalText.lang = translated.sourceLanguage;
      const translation = node("td", "", row.translated);
      translation.lang = currentLanguage;
      line.append(label, originalText, translation);
      body.append(line);
    }
    table.append(head, body);
    bilingual.append(table);
  } else if (job.description) {
    bilingual.append(node("p", "ai-privacy", t("Translation is not yet available in this language. Choose Organize & translate.")));
  }
  detailsView.replaceChildren(details, bilingual, description, notes);
}

function renderFrame(job) {
  if (framedJob === job) return;
  framedJob = job;
  frameHost.replaceChildren();
  if (!job) return;

  const frame = node("iframe");
  frame.title = t("Website preview: {title}", { title: displayTitle(job) });
  frame.referrerPolicy = "no-referrer";
  frame.setAttribute("sandbox", job.kind === "sample" ? "" : "allow-scripts");
  frame.src = job.url;
  frameHost.append(frame);
}

function renderWebsite(job, visible) {
  const isExternal = job.kind !== "sample";
  const mixedContent = location.protocol === "https:" && job.url.startsWith("http:");
  const showFrame = visible && !mixedContent && (!isExternal || embedRequested);
  const showFallback = visible && isExternal && !showFrame;
  element("posting-fallback").hidden = !showFallback;
  element("posting-actions").hidden = !visible || !isExternal;
  element("posting-fallback-copy").textContent = t(mixedContent
    ? "This link uses HTTP and can’t be embedded on this secure page. Open the original to view it."
    : "Some job sites block embedded previews. Open the original for the full posting, or try a preview here.");
  frameToggle.hidden = mixedContent;
  frameToggle.textContent = t(showFrame ? "Hide preview" : "Try embedded preview");
  frameToggle.setAttribute("aria-expanded", String(showFrame));
  element("frame-note").hidden = !showFrame || !isExternal;
  frameHost.hidden = !showFrame;
  renderFrame(showFrame ? job : null);
}

function renderPreview() {
  element("preview-empty").hidden = !!selected;
  element("selected-job").hidden = !selected;
  original.hidden = !selected;

  if (!selected) {
    original.removeAttribute("href");
    renderFrame(null);
    detailsView.replaceChildren();
    jobAi.refresh();
    jobImporter.refresh();
    return;
  }

  const title = displayTitle(selected);
  element("preview-title").textContent = title;
  element("preview-subtitle").textContent = [selected.company, selected.location, domain(selected)].filter(Boolean).join(" · ");
  original.href = selected.url;
  const showWebsite = view === "website";
  const showDetails = view === "details";
  const showAi = view === "ai";
  websiteTab.setAttribute("aria-pressed", String(showWebsite));
  detailsTab.setAttribute("aria-pressed", String(showDetails));
  aiTab.setAttribute("aria-pressed", String(showAi));
  websiteView.hidden = !showWebsite;
  detailsView.hidden = !showDetails;
  aiView.hidden = !showAi;
  if (showDetails) renderDetails(selected);

  renderWebsite(selected, showWebsite);
  const frame = frameHost.querySelector("iframe");
  if (frame) frame.title = t("Website preview: {title}", { title });
  jobAi.refresh();
  jobImporter.refresh();
}

function selectJob(job, revealPreview = false) {
  if (selected !== job) {
    embedRequested = false;
    view = job?.kind === "sample" ? "website" : "details";
  }
  selected = job;
  renderList();
  renderPreview();

  if (revealPreview && matchMedia("(max-width: 680px)").matches) {
    previewHeading.focus({ preventScroll: true });
    element("preview").scrollIntoView({ block: "start" });
  }
}

function setMessage(text, error = false) {
  addMessage.textContent = t(text);
  addMessage.hidden = !text;
  addMessage.classList.toggle("error", error);
  if (error) urlInput.setAttribute("aria-invalid", "true");
  else urlInput.removeAttribute("aria-invalid");
}

function addJob(job) {
  jobs.unshift(job);
  const saved = saveJobs();
  addForm.reset();
  searchInput.value = "";
  setMessage(saved ? "Link saved." : "Link added for this session only.");
  selectJob(job, true);
  if (job.kind !== "sample" && element("auto-extract").checked) jobImporter.extract(job);
}

addForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const url = parseJobUrl(urlInput.value);
  if (!url) {
    setMessage("Enter a valid job link, such as https://company.com/careers/designer.", true);
    urlInput.focus();
    return;
  }

  const existing = jobs.find((job) => job.url === url.href);
  if (existing) {
    addForm.reset();
    searchInput.value = "";
    setMessage("This link is already in your list.");
    selectJob(existing, true);
    return;
  }

  addJob({ kind: "link", url: url.href, title: "", company: "", location: "", description: "", notes: "", addedAt: Date.now() });
});

urlInput.addEventListener("input", () => setMessage(""));
searchInput.addEventListener("input", renderList);
list.addEventListener("click", (event) => {
  const button = event.target.closest(".job-item");
  const job = button && jobs.find((entry) => entry.url === button.dataset.url);
  if (job) selectJob(job, true);
});

element("add-sample").addEventListener("click", () => {
  const existing = jobs.find((job) => job.url === sampleUrl);
  if (existing) {
    searchInput.value = "";
    selectJob(existing, true);
  } else {
    addJob({ ...sampleJob, addedAt: Date.now() });
  }
  if (!matchMedia("(max-width: 680px)").matches) previewHeading.focus();
});

websiteTab.addEventListener("click", () => {
  view = "website";
  renderPreview();
});
detailsTab.addEventListener("click", () => {
  view = "details";
  renderPreview();
});
aiTab.addEventListener("click", () => {
  view = "ai";
  renderPreview();
});
frameToggle.addEventListener("click", () => {
  embedRequested = !embedRequested;
  renderPreview();
});
element("website-description").addEventListener("click", () => openEditor("description"));

function openEditor(field = "title", trigger = document.activeElement) {
  if (!selected) return;
  editing = selected;
  editorTrigger = trigger;
  removeConfirm.hidden = true;
  for (const [key, field] of Object.entries(editFields)) field.value = editing[key];
  dialog.showModal();
  editFields[field].focus();
}

let editorTrigger = null;
editButton.addEventListener("click", () => openEditor());
const jobAi = createJobAi({ getJob: () => selected, editDescription: () => openEditor("description") });
const jobImporter = createJobImporter({
  getJob: () => selected,
  ai: jobAi,
  onSave: () => {
    const saved = saveJobs();
    renderList();
    renderPreview();
    return saved;
  }
});

for (const id of ["close-editor", "cancel-editor"]) {
  element(id).addEventListener("click", () => dialog.close());
}
dialog.addEventListener("close", () => {
  editing = null;
  editorTrigger?.focus();
  editorTrigger = null;
});

editForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!editing) return;
  if (["title", "company", "location", "description"].some((key) => editing[key] !== editFields[key].value.trim())) {
    jobImporter.cancel();
    editing.bilingual = {};
  }
  for (const [key, field] of Object.entries(editFields)) editing[key] = field.value.trim();
  if (!saveJobs()) setMessage("Changes apply for this session only.");
  else setMessage("");
  dialog.close();
  editorTrigger = view === "ai" ? aiTab : detailsTab;
  if (view !== "ai") view = "details";
  renderList();
  renderPreview();
});

element("remove-job").addEventListener("click", () => {
  removeConfirm.hidden = false;
  element("keep-job").focus();
});
element("keep-job").addEventListener("click", () => {
  removeConfirm.hidden = true;
  element("remove-job").focus();
});
element("confirm-remove").addEventListener("click", () => {
  if (!editing) return;
  jobImporter.cancel();
  jobs = jobs.filter((job) => job !== editing);
  const saved = saveJobs();
  dialog.close();
  editorTrigger = null;
  selectJob(null);
  setMessage(saved ? "Job removed." : "Job removed for this session only.");
  urlInput.focus();
});

document.addEventListener("languagechange", () => {
  setMessage("");
  renderList();
  renderPreview();
  if (element("local-badge").classList.contains("temporary")) warnStorage();
});
renderList();
renderPreview();
