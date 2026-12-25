import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";

const root = new URL("..", import.meta.url);
const data = JSON.parse(await readFile(new URL("data/site.json", root), "utf8"));

function esc(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

async function hashFile(rel) {
  const buf = await readFile(new URL(rel, root));
  return createHash("sha256").update(buf).digest("hex").slice(0, 10);
}

const cssV = await hashFile("assets/css/site.css");
const jsV = await hashFile("assets/js/public.js");
const fancyCssV = await hashFile("assets/vendor/fancybox/fancybox.css");

function glyphIcon(transform, body) {
  return `<svg viewBox="0 0 22 22" width="22" height="22" aria-hidden="true" focusable="false"><g transform="${transform}" fill="#FFFFFF">${body}</g></svg>`;
}

function iconMax() {
  return glyphIcon("translate(-3.392 -3.392) scale(0.028784)", `<path fill-rule="evenodd" d="M508.211 878.328c-75.007 0-109.864-10.95-170.453-54.75-38.325 49.275-159.686 87.783-164.979 21.9 0-49.456-10.95-91.248-23.36-136.873-14.782-56.21-31.572-118.807-31.572-209.508 0-216.626 177.754-379.597 388.357-379.597 210.785 0 375.947 171.001 375.947 381.604.707 207.346-166.595 376.118-373.94 377.224m3.103-571.585c-102.564-5.292-182.499 65.7-200.201 177.024-14.6 92.162 11.315 204.398 33.397 210.238 10.585 2.555 37.23-18.98 53.837-35.587a189.8 189.8 0 0 0 92.71 33.032c106.273 5.112 197.08-75.794 204.215-181.95 4.154-106.382-77.67-196.486-183.958-202.574Z"/>`);
}

function iconTelegram() {
  return glyphIcon("translate(-7.658 -10.312) scale(1.6882)", `<path d="M16.906 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>`);
}

function iconWhatsapp() {
  return glyphIcon("translate(0 0) scale(0.91667)", `<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>`);
}

function iconPhone() {
  return glyphIcon("translate(-2.316 -3.473) scale(1.15789)", `<path d="M9 3a1 1 0 0 1 .877 .519l.051 .11l2 5a1 1 0 0 1 -.313 1.16l-.1 .068l-1.674 1.004l.063 .103a10 10 0 0 0 3.132 3.132l.102 .062l1.005 -1.672a1 1 0 0 1 1.113 -.453l.115 .039l5 2a1 1 0 0 1 .622 .807l.007 .121v4c0 1.657 -1.343 3 -3.06 2.998c-8.579 -.521 -15.418 -7.36 -15.94 -15.998a3 3 0 0 1 2.824 -2.995l.176 -.005h4z"/>`);
}

function iconMail() {
  return glyphIcon("translate(-2.2 -2.2) scale(1.1)", `<path d="M22 7.535v9.465a3 3 0 0 1 -2.824 2.995l-.176 .005h-14a3 3 0 0 1 -2.995 -2.824l-.005 -.176v-9.465l9.445 6.297l.116 .066a1 1 0 0 0 .878 0l.116 -.066l9.445 -6.297z"/><path d="M19 4c1.08 0 2.027 .57 2.555 1.427l-9.555 6.37l-9.555 -6.37a2.999 2.999 0 0 1 2.354 -1.42l.201 -.007h14z"/>`);
}

const icons = {
  get telegram() { return iconTelegram(); },
  get whatsapp() { return iconWhatsapp(); },
  get max() { return iconMax(); },
  doc: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" x="6" y="3" width="12" height="18" rx="1.5"/><path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M9 8h6M9 12h6M9 16h4"/></svg>`,
  award: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle fill="none" stroke="currentColor" stroke-width="1.7" cx="12" cy="8" r="4"/><path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M9 12.5 8 21l4-2 4 2-1-8.5"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M12 3 19 6v6c0 4.2-2.8 7.2-7 9-4.2-1.8-7-4.8-7-9V6z"/></svg>`,
  get phone() { return iconPhone(); },
  get mail() { return iconMail(); },
  arrow: `<svg class="contact-arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="m9 5 7 7-7 7"/></svg>`,
  fold: `<svg class="fold-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="m6 9 6 6 6-6"/></svg>`,
  book: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M4 6.5h16V19H4zM12 6.5V19"/></svg>`,
  work: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M3 12h4l2.2-5 3.2 10 2.2-5H21"/></svg>`,
  eye: `<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse fill="none" stroke="currentColor" stroke-width="1.7" cx="12" cy="12" rx="8.5" ry="5.2"/><circle fill="none" stroke="currentColor" stroke-width="1.7" cx="12" cy="12" r="2.2"/></svg>`,
  pin: `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 2.8c-3.3 0-6 2.6-6 5.9 0 4.4 6 12.5 6 12.5s6-8.1 6-12.5c0-3.3-2.7-5.9-6-5.9zm0 8.1a2.2 2.2 0 1 1 0-4.4 2.2 2.2 0 0 1 0 4.4z"/></svg>`,
  handClick: `<svg class="map-tap-icon" viewBox="0 0 24 24" width="52" height="52" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" focusable="false" aria-hidden="true">
                    <g class="map-tap-hand">
                      <path d="M8 13v-8.5a1.5 1.5 0 0 1 3 0v7.5"/>
                      <path d="M11 11.5v-2a1.5 1.5 0 0 1 3 0v2.5"/>
                      <path d="M14 10.5a1.5 1.5 0 0 1 3 0v1.5"/>
                      <path d="M17 11.5a1.5 1.5 0 0 1 3 0v4.5a6 6 0 0 1 -6 6h-2h.208a6 6 0 0 1 -5.012 -2.7l-.196 -.3c-.312 -.479 -1.407 -2.388 -3.286 -5.728a1.5 1.5 0 0 1 .536 -2.022a1.867 1.867 0 0 1 2.28 .28l1.47 1.47"/>
                    </g>
                    <g class="map-tap-rays">
                      <path d="M5 3l-1 -1"/>
                      <path d="M4 7h-1"/>
                      <path d="M14 3l1 -1"/>
                      <path d="M15 6h1"/>
                    </g>
                    <circle class="map-tap-ripple" cx="9.5" cy="4.5" r="2.2"/>
                  </svg>`
};

function timelineIcon(name) {
  if (name === "diploma") return icons.doc;
  if (name === "shield") return icons.shield;
  if (name === "work") return icons.work;
  if (name === "eye") return icons.eye;
  return icons.book;
}

function contactIcon(kind, icon) {
  return `<span class="contact-icon contact-icon-${kind}" aria-hidden="true">${icon}</span>`;
}

function contactCopy(label, value) {
  return `<span class="contact-copy"><span>${esc(label)}</span><strong>${esc(value)}</strong></span>`;
}

function contactCard({ href, kind, icon, label, value, external = false }) {
  const rel = external ? ` rel="noopener noreferrer"` : "";
  return `<a class="contact-card" href="${esc(href)}"${rel}>${contactIcon(kind, icon)}${contactCopy(label, value)}${icons.arrow}</a>`;
}

function ctaRow() {
  const c = data.contacts;
  return `<a class="btn btn-primary" href="${esc(c.phoneHref)}">${esc(data.cta.primary)}</a>
    <a class="icon-btn icon-btn-max" href="${esc(c.maxHref)}" rel="noopener noreferrer" aria-label="Написать в MAX">${icons.max}</a>
    <a class="icon-btn icon-btn-tg" href="${esc(c.telegramHref)}" rel="noopener noreferrer" aria-label="Написать в Telegram">${icons.telegram}</a>
    <a class="icon-btn icon-btn-wa" href="${esc(c.whatsappHref)}" rel="noopener noreferrer" aria-label="Написать в WhatsApp">${icons.whatsapp}</a>
    <a class="icon-btn icon-btn-mail" href="${esc(c.emailHref)}" aria-label="Написать на почту">${icons.mail}</a>`;
}

function picture({ webp, jpeg, width, height, alt, className, extra = "", position = "" }) {
  const style = position ? ` style="object-position: ${esc(position)}"` : "";
  return `<picture>
          <source type="image/webp" srcset="${esc(webp)}">
          <img class="${esc(className)}" src="${esc(jpeg)}" width="${width}" height="${height}" alt="${esc(alt)}"${style} ${extra}>
        </picture>`;
}

function docIcon(item) {
  if (item.type === "Награда") return icons.award;
  if (item.type === "Аккредитация специалиста" || item.type === "Квалификация") return icons.shield;
  return icons.doc;
}

function docCard(item) {
  const tone = item.id === "award-2020" ? " doc-item-award" : item.highlight ? " doc-item-live" : "";
  const year = item.year ? `<span class="doc-year">${esc(item.year)}</span>` : "";
  const badge = item.badge ? `<span class="doc-badge">${esc(item.badge)}</span>` : "";
  return `<button class="doc-item${tone}" type="button" data-document aria-haspopup="dialog" aria-controls="doc-sheet" data-type="${esc(item.type)}" data-full-title="${esc(item.title)}" data-org="${esc(item.org || "")}" data-city="${esc(item.city || "")}" data-period="${esc(item.period || item.year || "")}" data-hours="${esc(item.hours || "")}" data-description="${esc(item.description || "")}">
      <span class="doc-icon">${docIcon(item)}</span>
      <span class="doc-copy">
        <span class="doc-type">${esc(item.type)}</span>
        <span class="doc-title">${esc(item.title)}</span>
        ${year}
        ${badge}
      </span>
    </button>`;
}

const person = data.person;
const contacts = data.contacts;
const site = data.site;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Physician",
  name: person.fullName,
  givenName: person.givenName,
  familyName: person.familyName,
  additionalName: person.patronymic,
  jobTitle: person.jobTitle,
  medicalSpecialty: ["Офтальмология", "Детская офтальмология"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "ул. Комарова, д. 2",
    postalCode: "453431",
    addressLocality: site.city,
    addressRegion: site.region,
    addressCountry: "RU"
  },
  url: site.url + "/",
  image: site.url + "/assets/img/og.jpg",
  telephone: "+79174742032",
  email: contacts.email,
  description: site.description,
  knowsLanguage: ["ru"]
};

const navLinks = data.nav.map((item) => `<li><a href="${esc(item.href)}">${esc(item.label)}</a></li>`).join("");

const highlights = data.services.highlights.map((item) => `<li>
        <h3>${esc(item.title)}</h3>
        <p>${esc(item.text)}</p>
      </li>`).join("");

const visitSteps = data.visit.steps.map((text) => `<li>${esc(text)}</li>`).join("");

const faqFolds = data.faq.items.map((item) => `<details class="fold">
      <summary>${esc(item.q)}${icons.fold}</summary>
      <p>${esc(item.a)}</p>
    </details>`).join("");

const folds = data.services.items.map((item) => {
  const blocks = item.blocks.map((block) => `<p><strong>${esc(block.label)}.</strong> ${esc(block.text)}</p>`).join("\n      ");
  return `<details class="fold study">
      <summary><span class="study-copy"><span class="study-title">${esc(item.title)}</span><span class="study-why">${esc(item.why)}</span></span>${icons.fold}</summary>
      ${blocks}
    </details>`;
}).join("");

const aboutLead = data.about.lead.map((text) => `<span>${esc(text)}</span>`).join("");
const aboutWork = data.about.work.map((text) => `<p>${esc(text)}</p>`).join("");

const timeline = data.experience.timeline.map((item) => {
  const body = item.items
    ? `<ul class="tl-list">${item.items.map((text) => `<li><p class="tl-text">${esc(text)}</p></li>`).join("")}</ul>`
    : `<p class="tl-text">${esc(item.text)}</p>`;
  const note = item.note ? `<p class="tl-note">${esc(item.note)}</p>` : "";
  return `<li class="tl${item.now ? " is-now" : ""}">
      <span class="tl-mark">${timelineIcon(item.icon)}</span>
      <div>
        <p class="tl-year">${esc(item.year)}</p>
        ${body}${note}
      </div>
    </li>`;
}).join("");

const books = data.library.items.map((item) => `<button class="book" type="button" data-image="${esc(item.cover)}" data-author="${esc(item.author)}" data-title="${esc(item.title)}" data-edition="${esc(item.edition)}" data-why="${esc(item.why)}" data-publisher="${esc(item.publisher)}">
      <img src="${esc(item.cover)}" alt="${esc(item.author)}. ${esc(item.title)}" width="${item.width}" height="${item.height}" loading="lazy" decoding="async">
    </button>`).join("");

const docs = data.documents.items.map(docCard).join("");

const mediaItems = data.media.items.map((item) => {
  const title = item.href
    ? `<h3><a href="${esc(item.href)}" rel="noopener noreferrer">${esc(item.title)}</a></h3>`
    : `<h3>${esc(item.title)}</h3>`;
  return `<article class="media-card">
        <p class="media-meta">${esc(item.kind)} · ${esc(item.source)} · ${esc(item.date)}</p>
        ${title}
        <p>${esc(item.text)}</p>
      </article>`;
}).join("");

const carouselSlides = person.carousel.map((slide, index) => {
  const loading = index === 0 ? 'fetchpriority="high" decoding="async"' : 'loading="lazy" decoding="async"';
  return `<figure class="hero-slide" id="hero-slide-${index + 1}">
            <a class="hero-slide-link" href="${esc(slide.jpeg)}" data-fancybox="gallery" data-caption="${esc(slide.alt)}">
              ${picture({ ...slide, width: 1200, height: 900, className: "", extra: loading })}
            </a>
          </figure>`;
}).join("");
const carouselDots = person.carousel.map((_, index) => `<button type="button" aria-label="Фото ${index + 1}" aria-controls="hero-slide-${index + 1}"${index === 0 ? ' aria-current="true"' : ""}></button>`).join("");

const indexHtml = `<!doctype html>
<html lang="ru">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="referrer" content="no-referrer">
  <title>${esc(site.title)}</title>
  <meta name="description" content="${esc(site.description)}">
  <link rel="canonical" href="${esc(site.url)}/">
  <meta name="theme-color" content="#1B5B4A">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="ru_RU">
  <meta property="og:title" content="${esc(site.title)}">
  <meta property="og:description" content="${esc(site.description)}">
  <meta property="og:url" content="${esc(site.url)}/">
  <meta property="og:image" content="${esc(site.url)}/assets/img/og.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="icon" href="/assets/img/favicon-32.png" sizes="32x32" type="image/png">
  <link rel="apple-touch-icon" href="/assets/img/apple-touch.png" sizes="180x180">
  <link rel="stylesheet" href="/assets/css/site.css?v=${cssV}">
  <link rel="stylesheet" href="/assets/vendor/fancybox/fancybox.css?v=${fancyCssV}">
  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
</head>
<body>
  <a class="skip" href="#main">К содержанию</a>
  <header class="nav">
    <div class="wrap nav-inner">
      <a class="brand" href="#hero"><img class="brand-mark" src="/favicon.svg" alt="" width="34" height="34"><span class="brand-text"><span class="brand-role">${esc(person.brandOverline)}</span><span class="brand-name">${esc(person.shortName)}</span></span></a>
      <button class="menu-btn" type="button" data-menu aria-expanded="false" aria-controls="site-nav" aria-label="Открыть меню">
        <span class="menu-icons">
          <svg class="menu-icon menu-burger" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
          <svg class="menu-icon menu-close" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
        </span>
      </button>
      <ul class="nav-links" id="site-nav">
        ${navLinks}
      </ul>
    </div>
  </header>
  <main id="main">
    <section class="hero" id="hero">
      <div class="wrap hero-grid">
        <div class="hero-copy">
          <p class="eyebrow">${esc(person.eyebrow)}</p>
          <h1>${esc(person.familyName)}<br>${esc(person.givenName)} ${esc(person.patronymic)}</h1>
          <p class="headline">${esc(person.role)}</p>
          <p class="practice">${esc(person.subtitle)}</p>
        </div>
        <div class="hero-carousel" data-carousel>
          <div class="hero-carousel-viewport">
            <div class="hero-carousel-track" tabindex="0" role="region" aria-roledescription="карусель" aria-label="Фотографии врача">
              ${carouselSlides}
            </div>
            <button class="hero-carousel-btn" type="button" data-prev aria-label="Предыдущее фото">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M15 5 8 12l7 7"/></svg>
            </button>
            <button class="hero-carousel-btn" type="button" data-next aria-label="Следующее фото">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="m9 5 7 7-7 7"/></svg>
            </button>
          </div>
          <div class="hero-carousel-dots">${carouselDots}</div>
        </div>
        <div class="hero-actions cta-row">
          ${ctaRow()}
        </div>
      </div>
    </section>

    <section class="section" id="care">
      <div class="wrap">
        <h2>${esc(data.services.title)}</h2>
        <p class="lede">${esc(data.services.lede)}</p>
        <ul class="services">${highlights}</ul>
        <div class="folds">${folds}</div>
      </div>
    </section>

    <section class="section" id="about">
      <div class="wrap about-wrap">
        <h2>${esc(data.about.title)}</h2>
        <p class="about-lead">${aboutLead}</p>
        <h3>${esc(data.about.workTitle)}</h3>
        <div class="about-work">${aboutWork}</div>
      </div>
    </section>

    <section class="section" id="visit">
      <div class="wrap visit-wrap">
        <h2>${esc(data.visit.title)}</h2>
        <ol class="steps">${visitSteps}</ol>
        <p class="visit-bring"><strong>Что взять с собой.</strong> ${esc(data.visit.bring)}</p>
      </div>
    </section>

    <section class="section" id="faq">
      <div class="wrap">
        <h2>${esc(data.faq.title)}</h2>
        <div class="folds">${faqFolds}</div>
      </div>
    </section>

    <section class="section" id="experience">
      <div class="wrap path-wrap">
        <h2>${esc(data.experience.title)}</h2>
        <p class="lede">${esc(data.experience.lede)}</p>
        <div class="path-single"><ol class="timeline">${timeline}</ol></div>
      </div>
    </section>

    <section class="section" id="documents">
      <div class="wrap">
        <h2>${esc(data.documents.title)}</h2>
        <div class="doc-track" tabindex="0" role="region" aria-label="Документы и награды">${docs}</div>
        <p class="doc-caption">${esc(data.documents.caption)}</p>
      </div>
    </section>

    <section class="section" id="library">
      <div class="wrap">
        <h2>${esc(data.library.title)}</h2>
        <p class="lede">${esc(data.library.lede)}</p>
      </div>
      <div class="slider library-slider" data-slider>
        <div class="slider-nav">
          <button type="button" data-prev aria-label="Прокрутить назад">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M15 5 8 12l7 7"/></svg>
          </button>
          <button type="button" data-next aria-label="Прокрутить вперёд">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="m9 5 7 7-7 7"/></svg>
          </button>
        </div>
        <div class="slider-track cover-reel" tabindex="0" role="region" aria-label="Библиотека">${books}</div>
      </div>
    </section>

    <section class="section" id="media">
      <div class="wrap">
        <h2>${esc(data.media.title)}</h2>
        <div class="media-list">${mediaItems}</div>
      </div>
    </section>

    <section class="section" id="contacts">
      <div class="wrap">
        <h2>Контакты</h2>
        <div class="contacts-layout">
          <div class="contact-cards">
            ${contactCard({ href: contacts.phoneHref, kind: "phone", icon: icons.phone, label: "Телефон", value: contacts.phone })}
            ${contactCard({ href: contacts.maxHref, kind: "max", icon: icons.max, label: "MAX", value: contacts.phone, external: true })}
            ${contactCard({ href: contacts.telegramHref, kind: "tg", icon: icons.telegram, label: "Telegram", value: contacts.phone, external: true })}
            ${contactCard({ href: contacts.whatsappHref, kind: "wa", icon: icons.whatsapp, label: "WhatsApp", value: contacts.phone, external: true })}
            ${contactCard({ href: contacts.emailHref, kind: "mail", icon: icons.mail, label: "Почта", value: contacts.email })}
          </div>
          <article class="map-card">
            <div class="map-frame" data-map-guard>
              <iframe class="map-widget" src="${esc(contacts.mapWidgetSrc)}" title="Карта: ${esc(contacts.clinicTitle)}, ${esc(contacts.clinicAddress)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
              <button class="map-guard" type="button" aria-pressed="false" aria-label="${esc(contacts.mapHint)}">
                <span class="map-tap" aria-hidden="true">
                  ${icons.handClick}
                </span>
              </button>
              <button class="map-lock" type="button" hidden aria-label="${esc(contacts.mapLockLabel)}">
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M8 11V8.2A4 4 0 0 1 12 4.2 4 4 0 0 1 16 8.2V11"/><rect fill="none" stroke="currentColor" stroke-width="1.8" x="6.2" y="11" width="11.6" height="8.6" rx="1.8"/></svg>
              </button>
            </div>
            <div class="map-meta">
              <p class="map-title">${esc(contacts.clinicTitle)}</p>
              <p class="map-address">${esc(contacts.clinicAddress)}</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  </main>
  <footer class="site-footer">
    <div class="wrap">
      <p class="footer-line">${esc(data.footer.copy)}</p>
      <p class="footer-line"><a href="${esc(data.footer.privacyHref)}">${esc(data.footer.privacyLabel)}</a></p>
    </div>
  </footer>
  <nav class="dock cta-row" aria-label="Быстрые действия">
    ${ctaRow()}
  </nav>
  <dialog class="sheet-dialog doc-sheet" id="doc-sheet" aria-modal="true" aria-labelledby="doc-sheet-title">
    <div class="sheet-panel">
      <div class="sheet-body">
        <p class="doc-sheet-type" id="doc-sheet-type"></p>
        <h3 id="doc-sheet-title" tabindex="-1"></h3>
        <dl class="doc-sheet-facts">
          <div><dt>Организация</dt><dd id="doc-sheet-org"></dd></div>
          <div><dt>Город</dt><dd id="doc-sheet-city"></dd></div>
          <div><dt>Срок</dt><dd id="doc-sheet-period"></dd></div>
          <div><dt>Объём</dt><dd id="doc-sheet-hours"></dd></div>
        </dl>
        <p class="doc-sheet-text" id="doc-sheet-text"></p>
      </div>
      <div class="sheet-foot"><button class="btn btn-ghost sheet-close" type="button" id="doc-sheet-close">Закрыть</button></div>
    </div>
  </dialog>
  <dialog class="sheet-dialog book-dialog" id="book-dialog" aria-modal="true" aria-labelledby="book-dialog-title">
    <div class="sheet-panel">
      <div class="sheet-body">
        <img id="book-dialog-img" alt="">
        <p id="book-dialog-author"></p>
        <h3 id="book-dialog-title" tabindex="-1"></h3>
        <p id="book-dialog-edition"></p>
        <p id="book-dialog-why"></p>
        <p id="book-dialog-publisher"></p>
      </div>
      <div class="sheet-foot"><button class="btn btn-ghost sheet-close" type="button" id="book-dialog-close">Закрыть</button></div>
    </div>
  </dialog>
  <script type="module" src="/assets/js/public.js?v=${jsV}"></script>
</body>
</html>
`;

const privacy = data.privacy;
const privacyHtml = `<!doctype html>
<html lang="ru">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${esc(privacy.title)}</title>
  <meta name="description" content="${esc(privacy.description)}">
  <link rel="canonical" href="${esc(site.url)}/privacy.html">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="icon" href="/assets/img/favicon-32.png" sizes="32x32" type="image/png">
  <link rel="apple-touch-icon" href="/assets/img/apple-touch.png" sizes="180x180">
  <link rel="stylesheet" href="/assets/css/site.css?v=${cssV}">
</head>
<body>
  <a class="skip" href="#privacy">К содержанию</a>
  <header class="nav">
    <div class="wrap nav-inner">
      <a class="brand" href="/"><img class="brand-mark" src="/favicon.svg" alt="" width="34" height="34"><span class="brand-text"><span class="brand-role">${esc(person.brandOverline)}</span><span class="brand-name">${esc(person.shortName)}</span></span></a>
      <ul class="nav-links nav-links-always"><li><a href="/#contacts">Контакты</a></li><li><a href="/privacy.html">Персональные данные</a></li></ul>
    </div>
  </header>
  <main class="section policy-page" id="privacy">
    <div class="wrap prose">
      <p class="kicker">152-ФЗ</p>
      <h1>Политика обработки персональных данных</h1>
      <p class="policy-date">Редакция от ${esc(privacy.updated)}</p>
      <nav class="policy-toc" aria-label="Содержание">
        <p>Содержание</p>
        <ol>
          <li><a href="#s1">Общие положения</a></li>
          <li><a href="#s2">Какие данные обрабатываются</a></li>
          <li><a href="#s3">Цели обработки</a></li>
          <li><a href="#s4">Правовые основания</a></li>
          <li><a href="#s5">Способы обработки</a></li>
          <li><a href="#s6">Привлечённые сервисы</a></li>
          <li><a href="#s7">Сроки хранения</a></li>
          <li><a href="#s8">Права субъекта</a></li>
          <li><a href="#s9">Меры защиты</a></li>
          <li><a href="#s10">Изменение политики</a></li>
        </ol>
      </nav>

      <h2 id="s1">1. Общие положения</h2>
      <p>Настоящая политика определяет, как обрабатываются персональные данные на сайте <a href="${esc(site.url)}/">${esc(site.url)}</a>. Политика опубликована по статье 18.1 Федерального закона от 27.07.2006 № 152-ФЗ «О персональных данных».</p>
      <p>Оператор: ${esc(person.fullName)}, физическое лицо, г. ${esc(site.city)}, ${esc(site.region)}. По вопросам персональных данных можно позвонить по телефону <a href="${esc(contacts.phoneHref)}">${esc(contacts.phone)}</a>.</p>
      <p>Политика относится только к этому сайту: к его страницам и файлам. Слова «персональные данные», «обработка», «оператор» и «субъект» используются в значениях 152-ФЗ.</p>

      <h2 id="s2">2. Какие данные обрабатываются</h2>
      <p>На сайте нет форм. Сайт не просит имя, телефон, адрес электронной почты, сведения о здоровье и иные персональные данные и ничего из этого не сохраняет.</p>
      <p>Сайт не собирает персональные данные посетителей. Человек сам звонит, пишет на почту или в MAX, Telegram или WhatsApp. Такое обращение обрабатывается в выбранном сервисе связи, а не формой сайта.</p>
      <p>Сайт не запрашивает специальные категории персональных данных (статья 10 152-ФЗ). При неотложном состоянии звоните 103 или 112.</p>

      <h2 id="s3">3. Цели обработки</h2>
      <p>Сайт нужен, чтобы человек мог узнать о враче и выбрать способ связи. Формы на сайте нет, поэтому сайт не использует персональные данные для записи, рассылок или рекламы.</p>
      <p>Если человек сам звонит или пишет, цель обращения — ответить и согласовать приём. Это происходит вне сайта.</p>

      <h2 id="s4">4. Правовые основания</h2>
      <p>Отметка о согласии на сайте не собирается: форм нет, персональные данные через сайт не передаются. Если человек сам звонит или пишет, основание такого обращения — его собственное действие.</p>

      <h2 id="s5">5. Способы обработки</h2>
      <p>Сайт не ведёт базу обращений. Распространение персональных данных через сайт не производится. Маркетинговой обработки нет.</p>

      <h2 id="s6">6. Привлечённые сервисы</h2>
      <p>Сайт размещён на GitHub Pages. При открытии страницы хостинг может записывать IP-адрес и сведения о браузере в технические журналы. Серверы GitHub Pages находятся за пределами Российской Федерации. Это техническая особенность хостинга, а не сбор данных формой сайта.</p>
      <p>Шрифты Manrope и Cormorant Garamond загружаются с этого же сайта. Google Fonts и других внешних шрифтовых сервисов нет. Счётчиков аналитики нет: нет Яндекс Метрики, Google Analytics и иных систем веб-аналитики. Сайт не ставит cookie для аналитики и рекламы. Плееров нет.</p>
      <p>В разделе «Контакты» встроена карта Яндекса с адресом детской поликлиники. При открытии страницы браузер запрашивает виджет у Яндекса. Яндекс может получить IP-адрес и сведения о браузере и установить свои cookie по своим правилам. Сайт эти данные не сохраняет. Чтобы сдвинуть карту или изменить масштаб, нужно нажать на неё.</p>
      <p>Ссылки на MAX, Telegram, WhatsApp и почту открывают эти сервисы только если человек сам переходит по ссылке. WhatsApp принадлежит компании Meta, признанной экстремистской организацией и запрещённой в РФ.</p>

      <h2 id="s7">7. Сроки хранения</h2>
      <p>Сайт не хранит персональные данные посетителей. Технические журналы хостинга хранятся по правилам GitHub Pages.</p>
      <p>Если человек сам обратился по телефону или в мессенджере, сведения хранятся, пока нужна цель обращения, и не дольше одного года с даты последнего контакта по этому обращению, если нет другого законного основания.</p>

      <h2 id="s8">8. Права субъекта</h2>
      <p>По статьям 14–17 и 21 152-ФЗ человек вправе запросить доступ к своим данным, их уточнение, блокирование или удаление, отозвать согласие и обжаловать действия оператора в Роскомнадзор или в суд.</p>
      <p>Запрос можно направить по телефону <a href="${esc(contacts.phoneHref)}">${esc(contacts.phone)}</a>. Срок ответа — 10 рабочих дней (статья 14 часть 7 и статья 20 152-ФЗ).</p>

      <h2 id="s9">9. Меры защиты</h2>
      <ul>
        <li>сайт открывается по HTTPS;</li>
        <li>форм на сайте нет, отдельной базы обращений на сайте нет;</li>
        <li>сайт не собирает персональные данные посетителей.</li>
      </ul>

      <h2 id="s10">10. Изменение политики</h2>
      <p>Новая редакция публикуется на этой странице и действует с даты, указанной в начале. Редакция от ${esc(privacy.updated)}.</p>
      <p><a href="/">На главную</a></p>
    </div>
  </main>
  <footer class="site-footer">
    <div class="wrap">
      <p>${esc(data.footer.copy)}</p>
      <p><a href="/#contacts">Контакты</a> · <a href="/privacy.html">Персональные данные</a></p>
    </div>
  </footer>
</body>
</html>
`;

const robots = `User-agent: *
Allow: /

Sitemap: ${site.url}/sitemap.xml
`;

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${site.url}/</loc>
    <lastmod>${site.updated}</lastmod>
  </url>
  <url>
    <loc>${site.url}/privacy.html</loc>
    <lastmod>${site.updated}</lastmod>
  </url>
</urlset>
`;

await writeFile(new URL("index.html", root), indexHtml);
await writeFile(new URL("privacy.html", root), privacyHtml);
await writeFile(new URL("robots.txt", root), robots);
await writeFile(new URL("sitemap.xml", root), sitemap);
console.log("built index.html, privacy.html, robots.txt, sitemap.xml");
