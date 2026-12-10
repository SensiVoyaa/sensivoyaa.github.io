(() => {
  "use strict";

  const {ui, editorial: ed} = SV;
  const languages = SV.languages;
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const icons = {
    access:'<circle cx="12" cy="4" r="2"/><path d="M4 8h16M12 8v6m0 0-4 7m4-7 4 7"/>',
    route:'<circle cx="5" cy="5" r="2"/><circle cx="19" cy="19" r="2"/><path d="M7 5h8a4 4 0 0 1 0 8H9a3 3 0 0 0 0 6h8"/>',
    hand:'<path d="M4 12h3l3 3h4a2 2 0 0 0 0-4h-3L8 8H4m0 4v6h12l5-5a2 2 0 0 0-3-2l-2 2"/>',
    building:'<path d="M3 21h18M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16M10 21v-5h4v5M10 7h.01M14 7h.01M10 11h.01M14 11h.01"/>',
    pulse:'<path d="M3 12h4l3-6 4 12 3-6h4"/><path d="M6 4a5 5 0 0 1 6 2 5 5 0 0 1 9 3M3 15c2 3 6 5 9 7 3-2 7-4 9-7"/>',
    clipboard:'<rect x="5" y="5" width="14" height="17" rx="2"/><rect x="9" y="2" width="6" height="5" rx="1"/><path d="m8 14 2 2 5-5"/>',
    message:'<path d="M21 11a7 7 0 0 1-7 7H8l-5 3v-6a7 7 0 0 1 0-7 7 7 0 0 1 6-4h5a7 7 0 0 1 7 7Z"/><path d="M8 11h8"/>',
    chair:'<path d="M6 16v5m12-5v5M6 13V7a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v6M4 14c0-1 .7-2 2-2h12a2 2 0 0 1 2 2v3H4z"/>',
    sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19m0-14-1.4 1.4M6.4 17.6 5 19"/>',
    ear:'<path d="M6 9a6 6 0 1 1 11 3.4c-1.3 1.7-3 2.8-3 5.6a3 3 0 0 1-6 0m2-9a2 2 0 1 1 4 0c0 2-2 2-2 4"/>',
    leaf:'<path d="M20 4c-8 0-14 2-14 9a5 5 0 0 0 5 5c7 0 9-6 9-14ZM4 20l9-9"/>',
    stethoscope:'<path d="M4 3h2m6 0h2M4 3v5a5 5 0 1 0 10 0V3M9 13v2a5 5 0 0 0 10 0v-2"/><circle cx="19" cy="11" r="2"/>',
    drop:'<path d="M12 2c-2 4-7 8.3-7 13a7 7 0 0 0 14 0c0-4.7-5-9-7-13Z"/>',
    waves:'<path d="M3 7c3-4 6-4 9 0s6 4 9 0M3 12c3-4 6-4 9 0s6 4 9 0M3 17c3-4 6-4 9 0s6 4 9 0"/>',
    ecg:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M6 12h3l2-3 2 6 2-3h3"/>',
    portrait:'<circle cx="12" cy="8" r="4"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/>',
    image:'<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8" cy="8" r="1.5"/><path d="m5 17 5-5 3 3 3-4 3 4"/>',
    menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
    close:'<path d="m6 6 12 12M18 6 6 18"/>',
    printer:'<path d="M6 9V3h12v6m0 8h3v-7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v7h3"/><path d="M6 14h12v7H6zm11-3h1"/>',
    download:'<path d="M12 3v12m-4-4 4 4 4-4M4 17v4h16v-4"/>'
  };
  const icon = name => `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || icons.image}</svg>`;
  const escape = value => String(value ?? "").replace(/[&<>"']/g, char => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  }[char]));
  const storagePrefix = "sensivoya:";
  const read = key => {
    try { return JSON.parse(localStorage.getItem(storagePrefix + key)); }
    catch { return null; }
  };
  function write(key, value) {
    try {
      if (value === null) localStorage.removeItem(storagePrefix + key);
      else localStorage.setItem(storagePrefix + key, JSON.stringify(value));
      return true;
    } catch { return false; }
  }

  const requestedLanguage = new URLSearchParams(location.search).get("lang");
  const savedSettings = read("settings") || {};
  let lang = [requestedLanguage, savedSettings.lang, "en"].find(candidate => languages.includes(candidate));
  let size = [100, 112, 125, 150, 175, 200].includes(savedSettings.size) ? savedSettings.size : 100;
  let reduce = savedSettings.reduce === true;
  let plan = {clinic:"", procedure:"", choices:[]};
  let built = null;
  let planStatus = "";
  const savedCard = read("passport") || {};
  let passport = {
    title: typeof savedCard.title === "string" ? savedCard.title.slice(0, 80) : "",
    extra: typeof savedCard.extra === "string" ? savedCard.extra.slice(0, 500) : "",
    choices: Array.isArray(savedCard.choices) ? savedCard.choices : []
  };
  let cardStatus = "";
  let panel = null;
  let opener = null;
  let menuOpen = false;
  const dialog = $("#detail");
  const availableClinics = SV.clinics.filter(clinic => clinic.confirmed === true || clinic.id === "example-clinic");
  const nav = [["home","home"],["mission","mission"],["clinics","clinics"],["procedures","procedures"],["planner","planner"],["passport","passport"],["impact","impact"],["founder","founder"]];
  const localReview = location.protocol === "file:" && new URLSearchParams(location.search).get("review") === "1";
  const approved = entry => entry?.review?.status === "approved" && entry.review.reviewer?.trim() && /^\d{4}-\d{2}-\d{2}$/.test(entry.review.date);
  const localized = value => Array.isArray(value) ? value[languages.indexOf(lang)] || value[0] || "" : value || "";
  const l = value => escape(localized(value));
  const t = key => l(ui[key]);
  const mapped = (key, vars) => t(key).replace(/\{(\w+)\}/g, (_, name) => escape(vars[name]));
  const languageName = {en:"English",az:"Azərbaycan dili",ru:"Русский"};
  const brand = () => '<a class="brand" href="#home" aria-label="Sensivoya"><img width="36" height="36" alt="" src="assets/sensivoya.svg"><span>Sensivoya</span></a>';
  const button = (key, label, classes = "secondary", symbol = "") =>
    `<button type="button" class="button ${classes}" data-action="${escape(key)}">${symbol ? icon(symbol) : ""}${label}</button>`;
  const link = (target, key, classes = "secondary") => `<a class="button ${classes}" href="#${target}">${t(key)}</a>`;
  const tile = name => `<span class="icon-tile">${icon(name)}</span>`;
  const tag = key => `<span class="tag">${t(key)}</span>`;
  const intro = (title, description, label = "") =>
    `<div class="intro">${label ? `<p class="kicker with-line">${label}</p>` : ""}<h2>${title}</h2><p>${description}</p></div>`;
  const photo = (image, fallback = "image", eager = false) => {
    const id = escape(image?.id || "photo-pending");
    if (!image?.src) return `<div class="media placeholder" data-image-slot="${id}">${icon(fallback)}<span>${t("noPhoto")}</span></div>`;
    return `<div class="media" data-image-slot="${id}"><img src="${escape(image.src)}" alt="${l(image.alt)}" style="object-position:${escape(image.position || "center")}" loading="${eager ? "eager" : "lazy"}" ${eager ? 'fetchpriority="high"' : ""}></div>`;
  };
  const preferences = ids => ed.preferences.filter(item => ids.includes(item.id));
  const checks = (name, selection) => `<fieldset><legend>${t("preferences")}</legend><div class="checks">${ed.preferences.map(item =>
    `<label class="check"><input type="checkbox" name="${name}" value="${item.id}" ${selection.includes(item.id) ? "checked" : ""}><span>${l(item.card)}</span></label>`).join("")}</div></fieldset>`;
  const checked = (form, name) => Array.from(form.querySelectorAll(`input[name="${name}"]:checked`), input => input.value);
  const clinicById = id => availableClinics.find(clinic => clinic.id === id);
  const procedureById = id => SV.procedures.find(procedure => procedure.id === id);
  const releasedGuide = id => approved(SV.released.procedures[id]) ? SV.released.procedures[id] : null;
  const releasedToolkit = id => approved(SV.released.toolkit[id]) ? SV.released.toolkit[id] : null;
  const reviewedLabel = ["Specialist reviewed","Mütəxəssis tərəfindən yoxlanılıb","Проверено специалистом"];
  const reviewTag = (entry, isDraft) => isDraft ? tag("draftPreview") : `<span class="tag">${l(reviewedLabel)} · ${escape(entry.review.date)}</span>`;

  function applySettings() {
    document.documentElement.lang = lang;
    document.documentElement.style.fontSize = size + "%";
    document.documentElement.dataset.reduceMotion = String(reduce);
    document.documentElement.dataset.largeText = String(size > 112);
    document.title = `Sensivoya | ${localized(ed.heroFirst)} ${localized(ed.heroSecond)}`;
    $('meta[name="description"]').content = localized(ed.heroText);
  }

  function updateNav() {
    const current = location.hash.slice(1) || "home";
    document.querySelectorAll(".nav a").forEach(anchor => {
      if (anchor.hash === "#" + current) anchor.setAttribute("aria-current", "location");
      else anchor.removeAttribute("aria-current");
    });
  }

  function header() {
    $("#header").innerHTML = `<div class="masthead wrap">${brand()}
      <nav class="nav${menuOpen ? " open" : ""}" id="site-nav" aria-label="${t("mainNav")}">
      ${nav.map(([key, id]) => `<a href="#${id}">${t(key)}</a>`).join("")}</nav>
      <div class="header-actions">
        <select id="language" class="language" aria-label="${t("language")}">
          ${languages.map(code => `<option value="${code}" lang="${code}" aria-label="${languageName[code]}" ${code === lang ? "selected" : ""}>${code.toUpperCase()}</option>`).join("")}
        </select>
        <button type="button" class="icon-button" data-action="settings" aria-haspopup="dialog" aria-label="${t("accessibility")}">${icon("access")}</button>
        <button type="button" class="icon-button menu-toggle" data-action="menu" aria-controls="site-nav" aria-expanded="${menuOpen}" aria-label="${t("menu")}">${icon("menu")}</button>
      </div></div>`;
    updateNav();
  }

  function footer() {
    $("#footer").innerHTML = `<div class="footer-inner wrap">${brand()}<div class="footer-links">
      ${["toolkit","fieldwork","passport"].map(key => `<a class="inline-link" href="#${key}">${t(key)}</a>`).join("")}
      </div><p>${t("disclaimer")}</p></div>`;
  }

  function hero() {
    return `<section class="hero wrap" id="home" tabindex="-1"><div class="hero-copy">
      <p class="kicker with-line">${l(ed.initiative)}</p>
      <h1>${l(ed.heroFirst)} <span>${l(ed.heroSecond)}</span></h1>
      <p>${l(ed.heroText)}</p><div class="actions">${link("planner","goPlanner","")}${link("mission","goMission")}</div>
      </div><figure class="hero-visual">${photo(ed.heroImage,"message",true)}<figcaption>${l(ed.heroImage.caption)}</figcaption></figure></section>`;
  }

  function quickTools() {
    return `<section class="tool-band" id="preparation"><div class="wrap section">
      <div class="intro"><h2>${l(ed.toolsTitle)}</h2></div>
      <div class="tool-grid">${ed.cards.map(card => `<a class="tool-card" href="#${card.id}">
      ${tile(card.icon)}<h3>${t(card.id)}</h3><p>${l(card.text)}</p></a>`).join("")}</div>
      </div></section>`;
  }

  function mission() {
    return `<section class="mission" id="mission" tabindex="-1"><div class="wrap section">
      ${intro(l(ed.missionTitle),l(ed.missionText),t("mission"))}
      <div class="three">${ed.principles.map(item => `<article class="principle" id="principle-${item.id}">${icon(item.icon)}<h3>${l(item.title)}</h3><p>${l(item.text)}</p></article>`).join("")}</div>
      </div></section>`;
  }

  function clinicDirectory() {
    return `<section class="wrap section" id="clinics" tabindex="-1">
      ${intro(t("clinics"),l(ed.clinicIntro))}
      <div class="directory">${availableClinics.map(clinic => `<article class="panel clinic-card" id="clinic-${clinic.id}">
        ${photo(clinic.cover,"building")}<div class="clinic-copy">
          ${clinic.logo.src ? `<img class="clinic-logo" data-image-slot="${clinic.logo.id}" src="${escape(clinic.logo.src)}" alt="${l(clinic.logo.alt)}" loading="lazy">` : ""}
          ${tag(clinic.confirmed ? "verified" : "preview")}
          <h3>${l(clinic.name)}</h3><p class="subtle">${l(clinic.location)}</p><p>${l(clinic.description)}</p>
          <div class="actions">${button("journey:" + clinic.id,t("openJourney"),"")}${button("map:" + clinic.id,t("map"))}</div>
        </div></article>`).join("")}</div>
      </section>`;
  }

  function procedureExplorer() {
    return `<section class="soft eyeline" id="procedures" tabindex="-1"><div class="wrap section">
      ${intro(t("procedures"),l(ed.procedureIntro))}
      <div class="procedure-grid">${SV.procedures.map(item => `<article class="guide-card" id="guide-${item.id}">
        ${tile(item.icon)}<h3>${l(item.title)}</h3>${releasedGuide(item.id) ? reviewTag(releasedGuide(item.id),false) : tag("reviewPending")}
        ${button("guide:" + item.id,t("lookInside"),"secondary small")}
      </article>`).join("")}</div></div></section>`;
  }

  function selectField(id, label, empty, data, value) {
    return `<div class="field"><label for="${id}">${t(label)}</label><select id="${id}">
      <option value="">${t(empty)}</option>${data.map(item => `<option value="${item.id}" ${item.id === value ? "selected" : ""}>${l(item.name || item.title)}</option>`).join("")}
    </select></div>`;
  }

  function planner() {
    return `<section class="wrap section" id="planner" tabindex="-1">${intro(t("planner"),l(ed.plannerIntro))}
      <div class="split"><form class="panel" id="plan-form">
        <div class="select-grid">${selectField("plan-clinic","clinic","generalClinic",availableClinics,plan.clinic)}
        ${selectField("plan-procedure","procedure","generalProcedure",SV.procedures,plan.procedure)}</div>
        ${checks("plan-choice",plan.choices)}
        <div class="actions"><button type="submit" class="button">${t("build")}</button></div>
        <p class="subtle">${t("privacy")}</p><p class="status" id="plan-status" role="status">${planStatus ? t(planStatus) : ""}</p>
      </form><div class="side-result" id="plan-result"></div></div></section>`;
  }

  function communication() {
    return `<section class="beige eyeline" id="passport" tabindex="-1"><div class="wrap section">${intro(t("passport"),l(ed.passportIntro))}
      <div class="split"><form class="panel" id="passport-form">
        <div class="field"><label for="card-title">${t("cardTitle")}</label>
        <input type="text" maxlength="80" id="card-title" autocomplete="off" value="${escape(passport.title)}"></div>
        ${checks("card-choice",passport.choices)}
        <div class="field"><label for="card-extra">${t("extra")}</label>
        <textarea maxlength="500" rows="3" id="card-extra" aria-describedby="card-help" autocomplete="off">${escape(passport.extra)}</textarea>
        <p class="subtle" id="card-help">${t("extraHelp")}</p></div>
        <div class="actions">${button("save-card",t("save"),"")}${button("clear-card",t("clear"))}</div>
        <p class="subtle">${t("privacy")}</p><p class="status" id="card-status" role="status">${cardStatus ? t(cardStatus) : ""}</p>
      </form><div class="side-result"><div class="preview-paper" id="passport-preview"></div>
      <div class="actions">${button("print-card",t("print"),"secondary","printer")}${button("download-card",t("download"),"secondary","download")}</div></div></div>
      </div></section>`;
  }

  function toolkit() {
    return `<section class="wrap section" id="toolkit" tabindex="-1">
      ${intro(t("toolkit"),l(ed.toolkitIntro))}
      <p class="body-copy">${t("toolkitState")}</p>
      <div class="three toolkit-list">${ed.toolkit.map(item => `<article class="panel" id="toolkit-${item.id}">
        ${tile(item.icon)}<h3>${l(item.title)}</h3>${releasedToolkit(item.id) ? reviewTag(releasedToolkit(item.id),false) : tag("reviewPending")}
        ${releasedToolkit(item.id) || (localReview && SV.drafts?.toolkit[item.id]) ? button("resource:" + item.id,t("openResource"),"secondary small") : ""}
      </article>`).join("")}</div>
      ${button("download-worksheet",t("toolkitDownload"),"secondary","download")}
      </section>`;
  }

  function fieldwork() {
    const entries = ed.gallery.filter(entry => entry.approved === true && entry.photo?.src);
    return `<section class="soft eyeline" id="fieldwork" tabindex="-1"><div class="wrap section">
      ${intro(t("fieldwork"),l(ed.fieldworkText))}
      ${entries.length ? `<div class="gallery-grid">${entries.map(entry => `<figure class="panel" id="gallery-${escape(entry.id)}">
        ${photo(entry.photo)}<figcaption><p class="kicker">${l(ed.galleryCategories[entry.category])}</p>
        ${entry.logo?.src ? `<img class="clinic-logo" data-image-slot="${escape(entry.logo.id)}" src="${escape(entry.logo.src)}" alt="${l(entry.logo.alt)}" loading="lazy">` : ""}
        <h3>${l(entry.title)}</h3><p>${l(entry.caption)}</p></figcaption>
      </figure>`).join("")}</div>` : `<p class="gallery-empty">${l(ed.emptyGallery)}</p>`}
      </div></section>`;
  }

  function impact() {
    const stats = ed.metrics.filter(item => item.verified === true && Number.isInteger(item.value) && item.value >= 0);
    return `<section class="wrap section" id="impact" tabindex="-1">${intro(t("impact"),l(ed.impactIntro))}
      <dl class="stats">${stats.map(item => `<div id="metric-${escape(item.id)}"><dt>${l(item.label)}</dt>
      <dd><strong>${new Intl.NumberFormat(lang).format(item.value)}</strong></dd>${item.detail ? `<dd>${l(item.detail)}</dd>` : ""}</div>`).join("")}</dl>
      </section>`;
  }

  function founder() {
    const founder = ed.founder;
    return `<section class="beige eyeline" id="founder" tabindex="-1"><div class="wrap section founder">
      <figure>${photo(founder.image,"portrait")}</figure>
      ${intro(l(founder.name),l(founder.bio),l(founder.role))}
      </div></section>`;
  }

  function renderPage() {
    applySettings();
    $("#skip").textContent = localized(ui.skip);
    header();
    $("#page").innerHTML = hero() + quickTools() + mission() + clinicDirectory() + procedureExplorer() + planner() + communication() + toolkit() + fieldwork() + impact() + founder();
    footer();
    renderPlan();
    renderPassport();
  }

  function readPlan() {
    const form = $("#plan-form");
    plan = {clinic:$("#plan-clinic").value, procedure:$("#plan-procedure").value, choices:checked(form,"plan-choice")};
  }

  function readPassport() {
    passport = {title:$("#card-title").value, extra:$("#card-extra").value, choices:checked($("#passport-form"),"card-choice")};
  }

  const list = (items, className = "") => `<ul class="${className}">${items.map(item => `<li>${item}</li>`).join("")}</ul>`;
  const planTitle = () => t("checklist");
  function planContent() {
    const clinic = clinicById(built.clinic);
    const procedure = procedureById(built.procedure);
    const tasks = Object.fromEntries(Object.entries(ed.checklist).map(([stage, items]) => [stage, items.map(l)]));
    if (procedure) {
      tasks.before.push(l(procedure.prompts[0]));
      tasks.during.push(...procedure.prompts.slice(1).map(l));
    }
    if (clinic?.confirmed) {
      for (const entry of clinic.accessibility.filter(item => item.confirmed === true)) tasks.arrival.push(l(entry.text));
    }
    for (const pref of preferences(built.choices)) {
      tasks[pref.id === "sound" ? "arrival" : "during"].push(l(pref.task));
    }
    return `<p class="choices-caption">${l(clinic?.name || ui.generalClinic)} · ${l(procedure?.title || ui.generalProcedure)}</p>
      ${Object.entries(tasks).map(([key, items]) => `<h4>${t(key)}</h4>${list(items,"checklist-list")}`).join("")}`;
  }

  function renderPlan() {
    $("#plan-result").innerHTML = `<div class="preview-paper"><h3 class="output-title">${planTitle()}</h3>
      ${built ? planContent() : `<p class="subtle">${t("emptyPlan")}</p>`}</div>
      ${built ? `<div class="actions">${button("print-plan",t("print"),"secondary","printer")}${button("download-plan",t("download"),"secondary","download")}</div>` : ""}`;
  }

  const passportTitle = () => escape(passport.title.trim()) || t("myTitle");
  function passportContent() {
    const items = preferences(passport.choices).map(item => l(item.card));
    const extra = escape(passport.extra.trim());
    if (!items.length && !extra) return `<p class="subtle">${t("cardEmpty")}</p>`;
    return (items.length ? list(items) : "") + (extra ? `<p class="user-copy">${extra}</p>` : "");
  }

  function renderPassport() {
    $("#passport-preview").innerHTML = `<h3 class="output-title">${passportTitle()}</h3>${passportContent()}`;
  }

  function documentMarkup(title, content) {
    return `<article class="print-doc" lang="${lang}"><p class="doc-brand">Sensivoya</p><h2>${title}</h2>${content}</article>`;
  }

  function printDocument(title, content) {
    $("#print-area").innerHTML = documentMarkup(title,content);
    document.body.dataset.printing = "true";
    window.print();
  }

  function downloadDocument(filename, title, content) {
    const html = `<!doctype html><html lang="${lang}"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${title} · Sensivoya</title>
      <style>body{font:1rem/1.55 system-ui,sans-serif;color:#203b35;margin:0;padding:1.5rem}article{max-width:40rem;margin:auto}h2{font-family:Georgia,serif;font-size:2rem}h4{margin-bottom:.4em}li{margin:.4rem 0}.checklist-list{list-style:none;padding:0}.checklist-list li::before{content:"□";margin-right:.5em}.user-copy{white-space:pre-wrap;overflow-wrap:anywhere}.doc-brand{font-weight:700}@media print{body{padding:0;color:black}h4{break-after:avoid}li{break-inside:avoid}}</style>
      ${documentMarkup(title,content)}</html>`;
    const url = URL.createObjectURL(new Blob([html],{type:"text/html;charset=utf-8"}));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `sensivoya-${filename}-${lang}.html`;
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url),3000);
  }

  function worksheetContent() {
    return ed.worksheet.map(label => `<h4>${l(label)}</h4><p>________________________________________________</p><p>________________________________________________</p>`).join("");
  }

  function settingsBody() {
    const sizes = [100,112,125,150,175,200];
    return `<div class="settings-panel"><div class="field">
      <label for="text-size">${t("textSize")}</label><select id="text-size">
      ${sizes.map(value => `<option value="${value}" ${value === size ? "selected" : ""}>${value}%</option>`).join("")}
      </select></div><label class="check"><input type="checkbox" id="reduce-motion" ${reduce ? "checked" : ""}>${t("reduce")}</label>
      <p class="subtle">${t("followsDevice")}</p></div>`;
  }

  function stepsBody(steps) {
    if (!steps.length) return `<p class="subtle">${t("noVerified")}</p>`;
    const step = steps[panel.step];
    const photos = step.photos || [];
    const image = photos[panel.photo];
    return `<ol class="steps-nav">${steps.map((item, index) =>
      `<li><button type="button" data-action="step:${index}" aria-label="${mapped("step",{current:index + 1,total:steps.length})}, ${l(item.title)}" ${index === panel.step ? 'aria-current="step"' : ""}>${index + 1}</button></li>`).join("")}</ol>
      <div class="step-box"><h3 id="current-step" tabindex="-1">${l(step.title)}</h3>
        ${photos.length ? photo(image,step.icon || "image") : ""}
        ${image?.caption ? `<p class="subtle">${l(image.caption)}</p>` : ""}
        ${photos.length > 1 ? `<label class="field" for="step-photo">${t("photos")}<select id="step-photo">
          ${photos.map((item,i) => `<option value="${i}" ${i === panel.photo ? "selected" : ""}>${l(item.caption || item.alt)}</option>`).join("")}</select></label>` : ""}
        <p>${l(step.text)}</p>
        ${step.sensory ? `<p><strong>${t("sensory")}</strong> · ${l(step.sensory)}</p>` : ""}
        ${step.say ? `<p><strong>${t("say")}</strong> · ${l(step.say)}</p>` : ""}
      </div><div class="step-controls">
        <button type="button" class="button secondary small" data-action="step:${panel.step - 1}" ${panel.step === 0 ? "disabled" : ""}>${t("previous")}</button>
        <p role="status">${mapped("step",{current:panel.step + 1,total:steps.length})}</p>
        <button type="button" class="button secondary small" data-action="step:${panel.step + 1}" ${panel.step + 1 >= steps.length ? "disabled" : ""}>${t("next")}</button>
      </div>`;
  }

  function journeyBody(clinic) {
    const details = clinic.confirmed ? clinic.accessibility.filter(item => item.confirmed === true) : [];
    return `${tag(clinic.confirmed ? "verified" : "preview")}${stepsBody(clinic.steps)}
      <details><summary>${t("accessInfo")}</summary>${details.length ? list(details.map(item => l(item.text))) : `<p>${t("noVerified")}</p>`}</details>
      <div class="actions">${button("map:" + clinic.id,t("map"),"secondary small")}</div>`;
  }

  function mapBody(clinic) {
    const fields = clinic.confirmed ? SV.sensoryFields.filter(field => clinic.sensory[field.id]?.confirmed === true && localized(clinic.sensory[field.id].text)) : [];
    return `${fields.length ? `<dl class="map-list">${fields.map(field => `<div><dt>${icon(field.icon)}${l(field.label)}</dt><dd>${l(clinic.sensory[field.id].text)}</dd></div>`).join("")}</dl>` : `<p>${t("noMap")}</p>`}
      <div class="actions">${button("journey:" + clinic.id,t("openJourney"),"secondary small")}</div>`;
  }

  function guideBody(procedure) {
    const reviewed = releasedGuide(procedure.id);
    const entry = reviewed || (localReview ? SV.drafts?.procedures[procedure.id] : null);
    if (entry?.steps?.length) return reviewTag(entry,!reviewed) + stepsBody(entry.steps) + `<p class="subtle">${t("disclaimer")}</p>`;
    const preview = procedure.prompts.map((prompt,index) => ({title:SV.prepStages[index],text:prompt}));
    return `${tag("reviewPending")}<p class="subtle">${t("reviewState")}</p>${stepsBody(preview)}`;
  }

  function resourceContent(entry) {
    return entry.sections.map(section => `<h3>${l(section.title)}</h3><p>${l(section.text)}</p>`).join("");
  }

  function renderDialog() {
    let title;
    let body;
    if (panel.kind === "settings") {
      title = t("accessibility");
      body = settingsBody();
    } else if (panel.kind === "journey" || panel.kind === "map") {
      const clinic = clinicById(panel.id);
      title = panel.kind === "map" ? `${t("map")} · ${l(clinic.name)}` : l(clinic.name);
      body = panel.kind === "map" ? mapBody(clinic) : journeyBody(clinic);
    } else if (panel.kind === "guide") {
      const procedure = procedureById(panel.id);
      title = l(procedure.title);
      body = guideBody(procedure);
    } else {
      const item = ed.toolkit.find(resource => resource.id === panel.id);
      const reviewed = releasedToolkit(panel.id);
      const entry = reviewed || SV.drafts?.toolkit[panel.id];
      title = l(item.title);
      body = reviewTag(entry,!reviewed) + resourceContent(entry) +
        `<div class="actions">${button("download-resource:" + item.id,t("download"),"secondary","download")}</div>`;
    }
    dialog.innerHTML = `<div class="dialog-inner"><div class="dialog-head"><h2 id="dialog-title" tabindex="-1">${title}</h2>
      <button type="button" class="icon-button" data-action="close" aria-label="${t("close")}">${icon("close")}</button>
      </div>${body}</div>`;
  }

  function show(kind, id, trigger) {
    if (!dialog.open) opener = trigger;
    panel = {kind,id,step:0,photo:0};
    renderDialog();
    if (!dialog.open) dialog.showModal();
    $("#dialog-title").focus();
  }

  document.addEventListener("click", event => {
    const trigger = event.target.closest("[data-action]");
    if (!trigger) {
      const anchor = event.target.closest('.nav a[href^="#"]');
      if (anchor && menuOpen) {
        menuOpen = false;
        $("#site-nav").classList.remove("open");
        $(".menu-toggle").setAttribute("aria-expanded","false");
        $(anchor.hash)?.focus({preventScroll:true});
      }
      return;
    }
    const [action, id] = trigger.dataset.action.split(":");
    switch (action) {
      case "menu":
        menuOpen = !menuOpen;
        $("#site-nav").classList.toggle("open",menuOpen);
        trigger.setAttribute("aria-expanded",String(menuOpen));
        break;
      case "settings": case "journey": case "map": case "guide": case "resource":
        show(action,id,trigger);
        break;
      case "close":
        dialog.close();
        break;
      case "step":
        panel.step = Number(id);
        panel.photo = 0;
        renderDialog();
        $("#current-step").focus();
        break;
      case "save-card":
        readPassport();
        cardStatus = write("passport",passport) ? "saved" : "storageError";
        $("#card-status").textContent = localized(ui[cardStatus]);
        break;
      case "clear-card":
        if (write("passport",null)) {
          passport = {title:"",extra:"",choices:[]};
          $("#passport-form").reset();
          $("#card-title").value = "";
          $("#card-extra").value = "";
          $("#passport-form").querySelectorAll('input[type="checkbox"]').forEach(input => input.checked = false);
          cardStatus = "cleared";
          renderPassport();
        } else cardStatus = "storageError";
        $("#card-status").textContent = localized(ui[cardStatus]);
        break;
      case "print-plan": printDocument(planTitle(),planContent()); break;
      case "download-plan": downloadDocument("visit-checklist",planTitle(),planContent()); break;
      case "print-card": printDocument(passportTitle(),passportContent()); break;
      case "download-card": downloadDocument("communication-card",passportTitle(),passportContent()); break;
      case "download-worksheet": downloadDocument("observation-worksheet",t("worksheetTitle"),worksheetContent()); break;
      case "download-resource": {
        const reviewed = releasedToolkit(id);
        const entry = reviewed || (localReview ? SV.drafts?.toolkit[id] : null);
        if (entry) downloadDocument(id,l(ed.toolkit.find(item => item.id === id).title),reviewTag(entry,!reviewed) + resourceContent(entry));
        break;
      }
    }
  });

  document.addEventListener("submit", event => {
    event.preventDefault();
    if (event.target.id !== "plan-form") return;
    readPlan();
    built = {...plan, choices:[...plan.choices]};
    planStatus = "generated";
    $("#plan-status").textContent = localized(ui.generated);
    renderPlan();
  });

  document.addEventListener("input", event => {
    if (!event.target.form) return;
    if (event.target.form.id === "passport-form") {
      readPassport();
      renderPassport();
      cardStatus = "";
      $("#card-status").textContent = "";
    }
    if (event.target.form.id === "plan-form") {
      readPlan();
      if (built) {
        built = null;
        planStatus = "edited";
        $("#plan-status").textContent = localized(ui.edited);
        renderPlan();
      }
    }
  });

  document.addEventListener("change", event => {
    const target = event.target;
    if (target.id === "language") {
      readPlan();
      readPassport();
      lang = target.value;
      const url = new URL(location.href);
      url.searchParams.set("lang",lang);
      try { history.replaceState(null,"",url); } catch {}
      renderPage();
      $("#language").focus({preventScroll:true});
    } else if (target.id === "text-size") {
      size = Number(target.value);
      applySettings();
    } else if (target.id === "reduce-motion") {
      reduce = target.checked;
      applySettings();
    } else if (target.id === "step-photo") {
      panel.photo = Number(target.value);
      renderDialog();
      $("#step-photo").focus();
    }
    if (["language","text-size","reduce-motion"].includes(target.id)) write("settings",{lang,size,reduce});
  });

  dialog.addEventListener("close", () => {
    panel = null;
    if (opener?.isConnected) opener.focus({preventScroll:true});
    opener = null;
  });
  window.addEventListener("hashchange",updateNav);
  window.addEventListener("afterprint",() => {
    delete document.body.dataset.printing;
    $("#print-area").replaceChildren();
  });
  document.addEventListener("keydown",event => {
    if (event.key === "Escape" && menuOpen && !dialog.open) {
      menuOpen = false;
      $("#site-nav").classList.remove("open");
      $(".menu-toggle").setAttribute("aria-expanded","false");
      $(".menu-toggle").focus();
    }
  });

  renderPage();
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  if (localReview) {
    const reviewScript = document.createElement("script");
    reviewScript.src = "../review/drafts.js";
    reviewScript.addEventListener("load",renderPage,{once:true});
    document.head.append(reviewScript);
  }
})();
