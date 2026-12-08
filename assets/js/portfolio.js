"use strict";

const data = window.PORTFOLIO;
const byId = (id) => document.getElementById(id);

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function icon(name, extraClass = "") {
  const node = element("i", ("icon " + extraClass).trim());
  node.dataset.icon = name;
  node.setAttribute("aria-hidden", "true");
  return node;
}

function picture(source, description = "") {
  const img = element("img");
  img.alt = description;
  img.loading = "lazy";
  img.src = source;
  return img;
}

function externalLink(label, url, className) {
  const link = element("a", className, label);
  link.href = url;
  if (!url.startsWith("#")) {
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }
  return link;
}

function renderProfile(profile) {
  document.title = profile.name + " | Portfolio";
  byId("brand-name").textContent = profile.name;
  byId("profile-name").textContent = profile.name;
  byId("profile-role").textContent = profile.role;
  if (profile.resume) {
    for (const id of ["profile-resume", "resume-preview", "resume-download"]) byId(id).href = profile.resume;
    byId("profile-resume").hidden = false;
    byId("resume-document").hidden = false;
  }
  byId("avatar").src = profile.avatar || "assets/images/avatar.png";
  byId("avatar").alt = "รูปโปรไฟล์ " + profile.name;
  byId("open-portraits").disabled = !profile.images?.length;
  byId("open-portraits").addEventListener("click", () => openGallery({ title: profile.name, images: profile.images }, { portrait: true }));

  const contacts = [
    { label: "อีเมล", value: profile.email, href: "mailto:" + profile.email, icon: "mail-outline" },
    { label: "โทรศัพท์", value: profile.phone, href: "tel:" + (profile.phone || "").replace(/[^0-9+]/g, ""), icon: "call-outline" },
    { label: "สาขาวิชา", value: profile.field, icon: "school-outline" },
    { label: "ที่ตั้ง", value: profile.location, icon: "location-outline" }
  ];
  for (const row of contacts.filter((item) => item.value)) {
    const item = element("li", "contact-item");
    const symbol = element("span", "icon-box");
    symbol.append(icon(row.icon));
    const info = element("div", "contact-info");
    const value = element(row.href ? "a" : "span", "contact-link", row.value);
    if (row.href) value.href = row.href;
    value.title = row.value;
    info.append(element("p", "contact-title", row.label), value);
    item.append(symbol, info);
    if (row.href) byId("contact-directory").append(item.cloneNode(true));
    byId("contact-list").append(item);
  }

  for (const item of profile.socials.filter((social) => social.url)) {
    const li = element("li", "social-item");
    const link = externalLink("", item.url, "social-link");
    link.setAttribute("aria-label", item.label);
    link.title = item.label;
    link.append(icon(item.icon || "globe-outline"));
    li.append(link);
    byId("social-list").append(li);
    if (!item.url.startsWith("#")) {
      const entry = element("li", "contact-item");
      const symbol = element("span", "icon-box");
      symbol.append(icon(item.icon || "globe-outline"));
      const info = element("div", "contact-info");
      info.append(element("p", "contact-title", item.label), externalLink(item.url.replace(/^https?:\/\//, ""), item.url, "contact-link"));
      entry.append(symbol, info);
      byId("contact-directory").append(entry);
    }
  }
  byId("social-divider").hidden = !byId("social-list").children.length;

  const toggle = document.querySelector(".info_more-btn");
  toggle.addEventListener("click", () => {
    const expanded = document.querySelector(".sidebar").classList.toggle("active");
    toggle.setAttribute("aria-expanded", String(expanded));
    toggle.setAttribute("aria-label", expanded ? "ย่อข้อมูลติดต่อ" : "แสดงข้อมูลติดต่อ");
    toggle.querySelector("span").textContent = expanded ? "ย่อข้อมูลติดต่อ" : "ข้อมูลติดต่อ";
  });
}

function renderAbout() {
  for (const paragraph of data.about) byId("intro").append(element("p", "", paragraph));
  for (const service of data.services) {
    const li = element("li", "service-item");
    const symbol = element("div", "service-icon-box");
    symbol.append(icon(service.icon));
    const copy = element("div", "service-content-box");
    copy.append(element("h4", "h4 service-item-title", service.title), element("p", "service-item-text", service.text));
    li.append(symbol, copy);
    byId("services").append(li);
  }
  for (const tool of data.tools) {
    const li = element("li", "clients-item");
    const tile = element("div", "tech-stack-card");
    if (tool.image) tile.append(picture(tool.image));
    tile.append(element("span", "tech-stack-name", tool.name));
    li.append(tile);
    byId("tools").append(li);
  }
  byId("service-title").hidden = !data.services.length;
  byId("services").hidden = !data.services.length;
  byId("tools").parentElement.hidden = !data.tools.length;
  byId("services").closest("section").hidden = !data.services.length && !data.tools.length;
}

function renderResume() {
  for (const language of data.languages || []) {
    byId("languages").append(element("li", "", language.name + " · " + language.level));
  }
  byId("language-section").hidden = !data.languages?.length;
  for (const skill of data.personalSkills || []) {
    byId("personal-skills").append(element("li", "", skill));
  }
  byId("personal-skills").closest("section").hidden = !data.personalSkills?.length;
  for (const section of ["education", "experience"]) {
    const list = byId(section);
    list.closest("section").hidden = !data[section].length;
    for (const row of data[section]) {
      const li = element("li", "timeline-item");
      li.append(element("h4", "h4 timeline-item-title", row.title), element("span", "", row.period), element("p", "timeline-text", row.text));
      list.append(li);
    }
  }
  const logos = new Map(data.tools.map((tool) => [tool.name, tool.image]));
  const groups = byId("skill-groups");
  groups.closest("section").hidden = !data.skillGroups.length;
  for (const section of data.skillGroups) {
    const group = element("div", "skill-tag-group");
    const tags = element("div", "skill-tag-list");
    for (const item of section.items) {
      const { name, image } = typeof item === "string" ? { name: item } : item;
      const logo = image || logos.get(name);
      const tag = element("span", "skill-tag");
      if (logo) tag.append(picture(logo));
      tag.append(name);
      tags.append(tag);
    }
    group.append(element("h4", "h5 skill-tag-heading", section.title), tags);
    groups.append(group);
  }
}

const dialog = byId("gallery");
const frame = byId("gallery-figure");
let slides = [];
let currentSlide = 0;

function showSlide(index) {
  currentSlide = (index + slides.length) % slides.length;
  const image = slides[currentSlide];
  const img = byId("gallery-image");
  frame.classList.remove("image-failed");
  img.alt = image.alt || byId("gallery-title").textContent;
  img.src = image.src;
  byId("gallery-caption").textContent = image.alt || "";
  byId("gallery-original").href = image.original || image.src;
  byId("gallery-counter").textContent = (currentSlide + 1) + " / " + slides.length;
  for (const [position, thumbnail] of [...byId("gallery-thumbnails").children].entries()) {
    thumbnail.setAttribute("aria-pressed", String(position === currentSlide));
  }
}

function openGallery(item, { portrait = false } = {}) {
  dialog.classList.toggle("portrait-view", portrait);
  slides = (item.images || []).filter((image) => image.src);
  byId("gallery-title").textContent = item.title;
  byId("gallery-subtitle").textContent = item.subtitle || item.category || "";
  byId("gallery-description").textContent = item.description || "";
  byId("project-evaluation").hidden = !item.evaluation;
  byId("evaluation-summary").textContent = item.evaluation || "";
  const source = byId("evaluation-source");
  source.hidden = !item.source?.url;
  if (item.source?.url) {
    source.href = item.source.url;
    source.textContent = item.source.label;
  } else {
    source.removeAttribute("href");
  }
  const link = byId("gallery-link");
  link.hidden = !item.link?.url;
  link.removeAttribute("href");
  if (item.link?.url) {
    link.href = item.link.url;
    link.textContent = item.link.label || "เปิดผลงาน";
  }
  frame.hidden = !slides.length;
  byId("gallery-photo-info").hidden = !slides.length;
  frame.classList.toggle("has-gallery", slides.length > 1);
  const thumbnails = byId("gallery-thumbnails");
  thumbnails.replaceChildren();
  thumbnails.hidden = slides.length < 2;
  if (slides.length > 1) {
    slides.forEach((slide, index) => {
      const button = element("button");
      button.type = "button";
      button.setAttribute("aria-label", "ภาพที่ " + (index + 1) + (slide.alt ? " · " + slide.alt : ""));
      button.append(picture(slide.src));
      button.addEventListener("click", () => showSlide(index));
      thumbnails.append(button);
    });
  }
  if (slides.length) showSlide(0);
  const videoFigure = byId("gallery-video");
  videoFigure.hidden = !item.video;
  if (item.video) {
    const video = videoFigure.querySelector("video");
    video.src = item.video.src;
    video.poster = item.video.poster;
    byId("video-caption").textContent = item.video.title;
  }
  dialog.scrollTop = 0;
  dialog.showModal();
  document.body.classList.add("dialog-open");
  byId("gallery-close").focus({ preventScroll: true });
}

byId("gallery-image").addEventListener("error", () => frame.classList.add("image-failed"));
byId("gallery-image").addEventListener("load", () => frame.classList.remove("image-failed"));
byId("gallery-close").addEventListener("click", () => dialog.close());
dialog.querySelector("[data-modal-prev]").addEventListener("click", () => showSlide(currentSlide - 1));
dialog.querySelector("[data-modal-next]").addEventListener("click", () => showSlide(currentSlide + 1));
dialog.addEventListener("close", () => {
  document.body.classList.remove("dialog-open");
  const video = byId("gallery-video").querySelector("video");
  if (video.hasAttribute("src")) {
    video.pause();
    video.removeAttribute("src");
    video.load();
  }
});
dialog.addEventListener("click", (event) => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
});
dialog.addEventListener("keydown", (event) => {
  if (slides.length < 2) return;
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    event.preventDefault();
    showSlide(currentSlide + (event.key === "ArrowRight" ? 1 : -1));
  }
});

function cover(item, isProject = false) {
  const figure = element("figure", isProject ? "project-img" : "awards-figure");
  const fallback = icon(item.icon || "images-outline", isProject ? "project-img-icon" : "awards-figure-icon");
  if (item.images?.[0]?.src) {
    const first = item.images[0];
    const img = picture(first.src, first.alt || item.title);
    img.addEventListener("error", () => figure.classList.add("no-image"));
    figure.append(img);
  } else {
    figure.classList.add("no-image");
  }
  figure.append(fallback);
  if (isProject) {
    const overlay = element("span", "project-item-icon-box");
    overlay.append(icon("eye-outline"));
    figure.append(overlay);
  }
  return figure;
}

function detailButton(item, className) {
  const button = element("button", className, item.title);
  button.type = "button";
  button.setAttribute("aria-haspopup", "dialog");
  button.addEventListener("click", () => openGallery(item));
  return button;
}

function cardTitle(item, tag, className) {
  const heading = element(tag, className);
  heading.append(detailButton(item, "card-trigger"));
  return heading;
}

function renderGallery(section, items) {
  const list = byId(section);
  list.closest("section").hidden = !items.length;
  for (const item of items) {
    const li = element("li", "awards-item");
    const card = element("div", "content-card awards-card");
    const copy = element("div", "awards-content");
    copy.append(cardTitle(item, "h4", "h4 awards-item-title"), element("span", "awards-item-result", item.subtitle), element("p", "awards-text", item.description));
    if (item.images?.length) card.append(cover(item));
    card.append(copy);
    li.append(card);
    list.append(li);
  }
}

function renderFeaturedProjects(projects) {
  if (!projects.length) return;
  byId("featured-project").hidden = false;
  byId("featured-controls").hidden = projects.length < 2;
  let current = 0;
  function show(index) {
    current = (index + projects.length) % projects.length;
    const item = projects[current];
    const button = detailButton(item, "featured-card");
    button.replaceChildren();
    const photo = item.images?.[0];
    if (photo?.src) {
      const image = picture(photo.src);
      image.loading = "eager";
      button.append(image);
    }
    const copy = element("span", "featured-copy");
    copy.append(element("span", "featured-category", item.category), element("strong", "", item.title));
    if (item.subtitle) copy.append(element("span", "featured-subtitle", item.subtitle));
    const arrow = element("span", "featured-arrow");
    arrow.append(icon("chevron-forward"));
    button.append(copy, arrow);
    byId("featured-preview").replaceChildren(button);
  }
  byId("featured-prev").addEventListener("click", () => show(current - 1));
  byId("featured-next").addEventListener("click", () => show(current + 1));
  show(0);
}

function renderProjects() {
  const list = byId("projects");
  const filters = byId("filters");
  const select = byId("category");
  const categories = [...new Set(data.projects.map((project) => project.category).filter(Boolean))];
  renderFeaturedProjects(data.projects);
  for (const item of data.projects) {
    const li = element("li", "project-item active");
    li.dataset.category = item.category || "";
    const card = element("div", "project-entry");
    const copy = element("div", "project-copy");
    copy.append(element("p", "project-category", item.category), cardTitle(item, "h3", "project-title"));
    if (item.subtitle) copy.append(element("p", "project-summary", item.subtitle));
    card.append(cover(item, true), copy, icon("chevron-forward", "project-arrow"));
    li.append(card);
    if (item.link?.url) {
      const link = externalLink(item.link.label || "เปิดผลงาน", item.link.url, "project-ext-link");
      link.append(icon("open-outline"));
      li.append(link);
    }
    list.append(li);
  }
  function filter(category) {
    select.value = category;
    for (const li of list.children) {
      li.classList.toggle("active", !category || li.dataset.category === category);
    }
    for (const button of filters.querySelectorAll("button")) {
      const selected = button.value === category;
      button.classList.toggle("active", selected);
      button.setAttribute("aria-pressed", String(selected));
    }
  }
  for (const category of ["", ...categories]) {
    const label = category || "ทั้งหมด";
    const li = element("li", "filter-item");
    const button = element("button", "", label);
    button.type = "button";
    button.value = category;
    button.addEventListener("click", () => filter(category));
    li.append(button);
    filters.append(li);
    select.add(new Option(label, category));
  }
  filters.hidden = select.parentElement.hidden = !categories.length;
  byId("no-projects").hidden = Boolean(data.projects.length);
  select.addEventListener("change", () => filter(select.value));
  filter("");
}

function setupContact(profile) {
  const panel = byId("map-panel");
  panel.hidden = !profile.mapQuery;
  if (profile.mapQuery) {
    const query = encodeURIComponent(profile.mapQuery);
    byId("map-label").textContent = profile.location || profile.mapQuery;
    byId("map-external").href = "https://www.google.com/maps/search/?api=1&query=" + query;
    byId("load-map").addEventListener("click", () => {
      const map = element("iframe");
      map.title = "แผนที่ " + (profile.location || profile.mapQuery);
      map.referrerPolicy = "strict-origin-when-cross-origin";
      map.src = "https://maps.google.com/maps?q=" + query + "&z=12&output=embed";
      panel.prepend(map);
      panel.classList.add("map-loaded");
      byId("map-external").focus({ preventScroll: true });
    }, { once: true });
  }

  const form = byId("contact-form");
  form.parentElement.hidden = !profile.email;
  byId("no-contact").hidden = Boolean(profile.mapQuery || profile.email);
  const fields = [...form.querySelectorAll("input, textarea")];
  function validate(input) {
    const emptyMessages = { name: "กรุณาระบุชื่อ", email: "กรุณาระบุอีเมลสำหรับตอบกลับ", message: "กรุณาเขียนข้อความ" };
    let error = "";
    if (!input.value.trim()) error = emptyMessages[input.name];
    else if (!input.validity.valid) error = "ตรวจสอบรูปแบบอีเมลอีกครั้ง";
    input.classList.toggle("is-invalid", Boolean(error));
    input.setAttribute("aria-invalid", String(Boolean(error)));
    byId(input.id + "-error").textContent = error;
    return !error;
  }
  for (const field of fields) {
    field.addEventListener("input", () => {
      if (field.classList.contains("is-invalid")) validate(field);
    });
  }
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const invalid = fields.filter((field) => !validate(field));
    if (invalid.length) {
      invalid[0].focus();
      return;
    }
    const name = byId("sender").value.trim();
    const subject = "ติดต่อจากพอร์ตโฟลิโอ · " + name;
    const body = name + "\n" + byId("reply-to").value.trim() + "\n\n" + byId("message").value.trim();
    window.location.href = "mailto:" + profile.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  });
}

function syncPage() {
  const pages = [...document.querySelectorAll("main article")];
  const id = location.hash.slice(1);
  const current = pages.find((page) => page.id === id) || byId("about");
  for (const page of pages) {
    page.hidden = page !== current;
    page.classList.toggle("active", page === current);
  }
  for (const link of document.querySelectorAll(".navbar-link")) {
    const active = link.hash === "#" + current.id;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  if (dialog.open) dialog.close();
  window.scrollTo(0, 0);
}

renderProfile(data.profile);
renderAbout();
renderGallery("activities", data.activities);
renderGallery("certificates", data.certificates);
renderResume();
renderProjects();
setupContact(data.profile);
syncPage();
window.addEventListener("hashchange", syncPage);
