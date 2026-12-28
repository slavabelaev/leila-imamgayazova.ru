import { readdir, readFile } from "node:fs/promises";

const root = new URL("..", import.meta.url);
const data = JSON.parse(await readFile(new URL("data/site.json", root), "utf8"));
const index = await readFile(new URL("index.html", root), "utf8");
const privacy = await readFile(new URL("privacy.html", root), "utf8");
const cname = (await readFile(new URL("CNAME", root), "utf8")).trim();
const robots = await readFile(new URL("robots.txt", root), "utf8");
const sitemap = await readFile(new URL("sitemap.xml", root), "utf8");
const css = await readFile(new URL("assets/css/site.css", root), "utf8");
const js = await readFile(new URL("assets/js/public.js", root), "utf8");
const favicon = await readFile(new URL("favicon.svg", root), "utf8");

const failures = [];
function ok(cond, message) {
  if (!cond) failures.push(message);
}

ok(cname === "leila-imamgayazova.ru", "CNAME");
ok(index.includes(data.person.fullName) || index.includes("Имамгаязова"), "hero name");
ok(index.includes(data.person.role), "hero role");
ok(index.includes("tel:+79174742032"), "phone href");
ok(index.includes("https://max.ru/+79174742032"), "max href");
ok(!index.includes("https://t.me/") && !index.includes("Telegram") && !index.includes("icon-btn-tg") && !index.includes("contact-icon-tg") && !data.contacts.telegram && !data.contacts.telegramHref, "telegram removed from contacts");
ok(index.includes("https://wa.me/79174742032"), "whatsapp href");
ok(data.contacts.email === "imamghaiazova63@mail.ru" && data.contacts.emailHref === "mailto:imamghaiazova63@mail.ru", "email in site data");
ok(index.includes("mailto:imamghaiazova63@mail.ru") && index.includes("imamghaiazova63@mail.ru"), "email href");
ok((index.match(/icon-btn-mail/g) || []).length === 2, "email icon in hero and dock");
ok(index.includes("contact-icon-mail") && index.includes("Почта"), "email contact card");
ok((index.match(/class="contact-arrow"/g) || []).length === 4, "arrows on all contact cards");
ok(index.includes("ул. Комарова, д. 2") && index.includes("Детская поликлиника ГБУЗ РБ «Благовещенская ЦРБ»"), "clinic address under map");
ok(index.includes('class="map-title" href="https://yandex.ru/maps/org/blagoveshchenskaya_tsentralnaya_rayonnaya_bolnitsa/128595015581/" target="_blank" rel="noopener noreferrer"') && index.includes('class="map-address" href="https://yandex.ru/maps/?rtext=~55.048077%2C55.947274&amp;rtt=auto" target="_blank" rel="noopener noreferrer"') && !index.includes("xn--80abbh2b6a4b") && css.includes(".map-title:hover, .map-title:focus-visible { color: var(--brand-hover); text-decoration: underline; }") && css.includes(".map-address:hover, .map-address:focus-visible { color: var(--brand); text-decoration: underline; }"), "map title and address are external links");
ok(index.includes('class="map-card"') && index.includes("https://yandex.ru/map-widget/v1/?ll=55.947274%2C55.048077&amp;z=16&amp;pt=55.947274%2C55.048077%2Cpm2gnm") && !index.includes("55.947563") && !index.includes("55.048653") && !index.includes("Открыть в Яндекс Картах") && !index.includes("map-open"), "map widget card without maps button");
ok(index.includes("data-map-guard") && index.includes('aria-label="Нажмите, чтобы взаимодействовать с картой"') && index.includes("map-tap-icon") && index.includes('aria-label="Закрыть управление"'), "map touch guard");
ok(index.includes('viewBox="0 0 24 24"') && index.includes('stroke="#fff"') && index.includes('stroke-width="1.8"') && index.includes("M8 13v-8.5a1.5 1.5 0 0 1 3 0v7.5") && index.includes("M5 3l-1 -1") && index.includes('cx="9.5"') && index.includes('cy="4.5"') && !index.includes("M22.2 8.4c0-1.5"), "outline hand-click map icon");
ok(!index.includes("map-guard-hint") && !index.includes(">Нажмите, чтобы взаимодействовать с картой<"), "no map hint pill");
ok(css.includes("rgba(29, 38, 32, 0.24)") && css.includes("width: 52px; height: 52px") && css.includes("drop-shadow(0 3px 10px rgba(0,0,0,0.45))") && css.includes("map-tap-press") && css.includes("map-tap-ripple") && css.includes("map-tap-rays") && css.includes("prefers-reduced-motion: reduce") && !css.includes("rgba(14, 30, 25, 0.24)") && !css.includes("rgba(14, 30, 25, 0.18)") && !css.includes("rgba(14, 30, 25, 0.46)"), "map scrim and tap animation without icon badge");
ok(css.includes(".map-lock { position: absolute; top: 12px; left: 12px;"), "map lock sits at the top-left");
ok(!index.includes("contact-icon-map"), "no plain address contact card");
ok(index.includes('class="services"') && index.includes("Приём детей и подростков") && index.includes("Профилактика и наблюдение") && index.includes("современном оборудовании детской поликлиники"), "care summary cards");
ok(index.includes('id="visit"') && index.includes("Как проходит приём") && index.includes('class="steps"') && css.includes(".steps li { position: relative;") && css.includes(".steps { grid-template-columns: repeat(3, minmax(0, 1fr));"), "visit section");
ok(index.includes('id="faq"') && index.includes("С какого возраста нужно проверять зрение ребёнку?") && index.includes("Нужно ли приносить старые выписки и очки?"), "faq section");
ok([
  ["care", data.services.title, data.services.lede],
  ["about", data.about.title, data.about.lede],
  ["visit", data.visit.title, data.visit.lede],
  ["faq", data.faq.title, data.faq.lede],
  ["experience", data.experience.title, data.experience.lede],
  ["documents", data.documents.title, data.documents.caption],
  ["library", data.library.title, data.library.lede],
  ["media", data.media.title, data.media.lede],
  ["contacts", "Контакты", data.contacts.lede]
].every(([id, title, lede]) => {
  const heading = `<h2>${title}</h2>`;
  const subtitle = `<p class="lede">${lede}</p>`;
  const section = index.slice(index.indexOf(`id="${id}"`));
  return section.includes(heading) && section.includes(subtitle) && section.indexOf(heading) < section.indexOf(subtitle);
}) && (index.match(/<p class="lede">/g) || []).length === 9, "every section heading is followed by a lede");
ok(css.includes("h2 { font-family: var(--serif); font-weight: 500; font-size: clamp(1.7rem, 3vw, 2.25rem); margin: 0 0 0.7rem; color: var(--brand); }") && css.includes(".lede { margin: 0 0 1.15rem; max-width: 42rem; }") && css.includes(".lede + .folds { margin-top: 0; }"), "section heading and lede spacing stay consistent");
ok(!index.includes("Направления работы") && !index.includes("Публикации и репортажи"), "no uneven section kickers");
ok(index.includes('class="wrap about-wrap"') && !index.includes("prose about-wrap"), "about heading uses section typography");
ok(index.includes(">Настоящее время<") && index.includes('aria-label="Образование и квалификация"') && index.includes('aria-label="Опыт работы"') && index.indexOf("1988–1993") < index.indexOf(">1993<"), "timeline columns and work chronology");
ok(index.includes("https://bash.news/bst/respublika-live/136775-radii-xabirov-respublika-live-g-blagoveshhensk-den-goroda-2026-g"), "respublika live link");
ok(css.includes("padding-bottom: calc(5.5rem + env(safe-area-inset-bottom))"), "mobile footer clears dock");
ok(css.includes(".contacts-layout { grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.08fr);"), "desktop contacts two-column map layout");
ok(css.includes(".nav-links a { min-height: 2.35rem; padding: 0.32rem 0.5rem; white-space: nowrap; font-size: 1rem; font-weight: 600; line-height: 1.2; border-radius: 999px; transition: color 0.18s ease, background-color 0.18s ease, transform 0.18s ease; }") && css.includes(".nav-links a:hover, .nav-links a:focus-visible { color: var(--brand); background: var(--sage); }") && css.includes(".nav-links a:active { color: var(--brand-hover); background: var(--sage); transform: translateY(1px); }") && !css.includes("font-size: 0.94rem;"), "desktop nav links are 16px with sage hover, focus, and active states");
ok(css.includes("grid-template-rows: repeat(4, minmax(4.25rem, 1fr))"), "four contact cards stretch with the map");
ok(css.includes("pointer-events: none") && js.includes("data-map-guard") && js.includes("setMapActive"), "map guard locks iframe until click");
ok(index.indexOf("carousel-1-square.jpg") < index.indexOf("carousel-2-square.jpg") && index.indexOf("carousel-2-square.jpg") < index.indexOf("carousel-3-square.jpg") && index.indexOf("carousel-3-square.jpg") < index.indexOf("carousel-4-square.jpg") && index.indexOf("carousel-4-square.jpg") < index.indexOf("carousel-5-square.jpg"), "new portrait photo is first carousel slide");
ok(css.includes("#documents, #documents .wrap, .doc-track { background: transparent; }"), "documents track uses transparent background");
ok(css.includes(".doc-track { display: flex; gap: 0.8rem; overflow-x: auto; overflow-y: hidden; -webkit-overflow-scrolling: touch; margin-inline: -1rem; padding: 0.55rem 1rem 0.75rem; scrollbar-width: none; }") && css.includes(".doc-track::-webkit-scrollbar { display: none; height: 0; }"), "mobile documents scroller is full-bleed without a scrollbar");
ok(css.includes(".media-list { display: grid; gap: 0.8rem; align-items: stretch; }") && css.includes(".media-list { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 0.8rem 1rem; }") && css.includes(".doc-track { display: flex; gap: 0.8rem;") && css.includes(".doc-track { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.8rem 1rem; overflow: visible; margin-inline: 0; padding: 0; }") && !css.includes(".doc-track { grid-template-columns: repeat(3, minmax(0, 1fr)); }"), "documents card gap matches media cards on mobile and desktop");
ok(css.includes(".services li, .fold, .steps li, .doc-item, .media-card, .contact-card, .map-card, .policy-toc { background: var(--white); border: 1px solid var(--line); border-radius: var(--radius); box-shadow: var(--shadow); }") && css.includes("--hover-line: #B6D1B9;") && css.includes("border-color: var(--hover-line)") && css.includes(".doc-track { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.8rem 1rem; overflow: visible; margin-inline: 0; padding: 0; }") && css.includes("min-height: 8.4rem; box-shadow: var(--shadow); }"), "cards share border, radius, shadow, and hover line");
ok(css.includes("white-space: nowrap") && css.includes("clamp(0.82rem, 3.6vw, 1.02rem)"), "narrow contact values stay on one line");
ok(css.includes(".contact-arrow") && css.includes("translateX(3px)") && css.includes("#F48324") && css.includes("#DE610E"), "contact arrow and mail styles");
ok(index.includes("Действует"), "accreditation badge");
ok(index.includes(`<h2>${data.documents.title}</h2>`) && index.includes(`<p class="lede">${data.documents.caption}</p>`) && index.indexOf(`<h2>${data.documents.title}</h2>`) < index.indexOf(`<p class="lede">${data.documents.caption}</p>`) && index.indexOf(`<p class="lede">${data.documents.caption}</p>`) < index.indexOf('class="doc-track"') && !index.includes("doc-caption") && !css.includes("doc-caption"), "documents caption sits under the heading as a lede");
ok(index.includes(data.footer.copy), "footer copy");
ok(index.includes("/privacy.html"), "privacy link");
ok(!index.includes("<form"), "no forms");
ok(!index.toLowerCase().includes("резюме"), "no resume");
ok(!index.includes(".pdf"), "no pdf");
ok(privacy.includes("152-ФЗ"), "privacy 152-FZ");
ok(privacy.includes("не собирает персональные данные") || privacy.includes("Сайт не собирает персональные данные"), "privacy no collection");
ok(robots.includes("https://leila-imamgayazova.ru/sitemap.xml"), "robots sitemap");
ok(sitemap.includes("https://leila-imamgayazova.ru/privacy.html"), "sitemap privacy");
ok(data.services.items.length === 5, "five services");
ok(data.documents.items.length === 8, "eight documents");
ok(!/аппаратн/i.test(index) && !/аппаратн/i.test(privacy) && !/аппаратн/i.test(JSON.stringify(data)), "no hardware treatment mentions");
ok(index.includes("диагностическое оборудование для проверки зрения") && index.includes("авторефкератометре POTEC"), "diagnostic equipment mentions stay");
ok(data.person.carousel.length === 5, "five carousel slides");
ok(data.library.items.length === 12, "twelve library books");
const libraryAuthors = data.library.items.map((item) => item.author).join(" | ");
ok(/Аветисов/.test(libraryAuthors) && /Сомов/.test(libraryAuthors) && /Катаргин/.test(libraryAuthors) && /Бржеск/.test(libraryAuthors) && /Нестеров/.test(libraryAuthors), "library authors are Russian ophthalmologists");
ok(!/Kanski|Kansky|Taylor|Hoyt|Shinder|Wills|Loskutov|Davies|Кански|Тейлор|Шиндер|Уиллс|Лоскутов/i.test(JSON.stringify(data.library)), "library has no foreign or translated titles");
const bookFiles = (await readdir(new URL("assets/img/books/", root))).filter((name) => !name.startsWith("."));
ok(bookFiles.length === 12, "twelve local book covers");
ok(index.includes("data-carousel"), "hero carousel");
ok(index.includes("carousel-1-square.jpg") && index.includes("carousel-5-square.jpg"), "carousel images");
ok(index.includes("carousel-1-square-480.webp 480w") && index.includes("carousel-5-square.webp 960w") && index.includes('sizes="(min-width: 900px) 960px, calc(100vw - 2rem)"'), "carousel square responsive srcset");
ok(!index.includes('media="(min-width: 900px)"') && index.includes("carousel-1-square.webp 960w") && index.includes("carousel-5-square-480.jpg 480w"), "carousel serves square crops on mobile and desktop");
ok(css.includes(".hero-slide img { display: block; width: 100%; height: auto; aspect-ratio: 1 / 1; object-fit: cover; object-position: center top; }") && !css.includes("aspect-ratio: 4 / 3"), "hero carousel is square on mobile and desktop");
ok(index.includes('style="object-position: center"') && !index.includes("object-position: center 18%"), "wide desk slide stays centered in the square frame");
ok(index.includes('href="/assets/img/carousel-1-full.jpg"') && index.includes('href="/assets/img/carousel-5-full.jpg"'), "fancybox opens uncropped full-res photos");
ok(index.includes("Врач-офтальмолог Имамгаязова Лейла Аскатовна") && index.includes("Диагностика на авторефкератометре POTEC") && index.includes("Рабочий кабинет детского офтальмолога") && index.includes("Приём в детской поликлинике Благовещенской ЦРБ"), "updated carousel captions");
ok(!index.includes("щелевой лампы") && !index.includes("таблицы Сивцева") && !index.includes("кабинет врача-офтальмолога 213"), "old gallery captions removed");
const galleryFiles = (await readdir(new URL("assets/img/", root))).filter((name) => name.startsWith("carousel-"));
ok(galleryFiles.length === 45, "five slides with 4:3, square, and full-res jpeg/webp assets");
ok(galleryFiles.every((name) => /^carousel-[1-5](?:-480|-full|-square|-square-480)?\.(?:jpg|webp)$/.test(name)), "only the five new gallery photos remain");
for (const slide of data.person.carousel) {
  ok(index.includes(slide.alt), `carousel alt: ${slide.alt}`);
  ok(index.includes(slide.full), `carousel full: ${slide.full}`);
  ok(index.includes(slide.jpeg) && index.includes(slide.webp), `carousel square crop: ${slide.jpeg}`);
  for (const rel of [slide.jpeg, slide.webp, slide.full, slide.jpeg.replace(".jpg", "-480.jpg"), slide.webp.replace(".webp", "-480.webp")]) {
    ok(galleryFiles.includes(rel.split("/").pop()), `gallery file: ${rel}`);
  }
}
ok(!index.includes("media-photos"), "no duplicate media gallery");
ok(!index.includes("hero-photo"), "no single hero photo");
ok(index.includes('<p class="eyebrow">Благовещенск · Дети и подростки</p>') && css.includes(".eyebrow { margin: 0 0 0.45rem; color: var(--ink); font-size: 1rem; font-weight: 700; }") && !css.includes(".eyebrow { margin: 0 0 0.45rem; color: var(--brand);"), "hero eyebrow uses dark ink so the brand heading stands out");
ok(index.includes('theme-color" content="#357A38"'), "brand theme color");
ok(favicon.includes('fill="#357A38"') && favicon.includes('stroke="#E7F3E8"') && favicon.includes('fill="#B6893B"') && !favicon.includes("#00A152") && !favicon.includes("#2B6E3A") && !favicon.includes("#038712") && !favicon.includes("#EAF7F0") && !favicon.includes("#EEF5EF") && !favicon.includes("#EEF6EE"), "brand favicon");
ok(index.includes('class="brand-mark" src="/favicon.svg"') && privacy.includes('class="brand-mark" src="/favicon.svg"'), "header brand mark uses favicon");
ok(css.includes("--brand: #357A38;") && css.includes("--brand-hover: #2A632D;") && css.includes("--brand-soft: #48964C;") && css.includes("--sage: #E7F3E8;") && css.includes("--sage-line: #C2DEC4;") && css.includes("--paper: #F5FAF5;") && css.includes("--ink: #1D2620;") && css.includes("--muted: #556258;") && css.includes("--line: #E0E5DF;") && css.includes("--shadow: 0 10px 28px rgba(53, 122, 56, 0.08);") && css.includes("--gold: #B6893B;") && css.includes("--gold-tint: #F7F1E3;") && css.includes("--gold-line: #E4D3B0;") && css.includes("--hover-line: #B6D1B9;") && css.includes(".nav { position: sticky; top: 0; z-index: 10; background: rgba(245, 250, 245, 0.96);") && css.includes(":focus-visible { outline: 2px solid var(--brand); outline-offset: 2px; }") && css.includes(".icon-btn-phone { background: linear-gradient(var(--brand-soft), var(--brand)); }") && css.includes(".contact-icon-phone { background: linear-gradient(var(--brand-soft), var(--brand)); }") && !css.includes("#00A152") && !css.includes("#008644") && !css.includes("#18B866") && !css.includes("#2B6E3A") && !css.includes("#21572D") && !css.includes("#3D8A4E") && !css.includes("#038712") && !css.includes("#026E0F") && !css.includes("#4B6300") && !css.includes("#82A402") && !css.includes("#93A900") && !css.includes("#1B5B4A") && !css.includes("#FAF9F5") && !css.includes("#EEF6EE") && !css.includes("#C5DFC6") && !index.includes("#00A152") && !index.includes("#008644") && !index.includes("#2B6E3A") && !index.includes("#038712") && !index.includes("#1B5B4A") && !index.includes("#4B6300") && !privacy.includes("#00A152") && !privacy.includes("#008644") && !privacy.includes("#2B6E3A") && !privacy.includes("#038712") && !privacy.includes("#1B5B4A") && !favicon.includes("#00A152") && !favicon.includes("#008644") && !favicon.includes("#2B6E3A") && !favicon.includes("#038712") && !favicon.includes("#1B5B4A"), "brand palette tokens");
ok(css.includes("h2::after { content: \"\"; display: block; width: 2.4rem; height: 1px; margin-top: 0.55rem; background: var(--gold); }") && css.includes(".timeline::before { content: \"\"; position: absolute; left: 15px; top: 8px; bottom: 8px; width: 2px; background: var(--gold-line); }") && css.includes(".doc-item-live { background: var(--sage); border-color: var(--sage-line); }") && css.includes(".doc-item-award { background: var(--gold-tint); border-color: var(--gold-line); }") && css.includes('.hero-carousel-dots button[aria-current="true"]::before { background: var(--brand); }'), "gold underlines and timeline, live sage card, gold award card");
ok(index.includes("doc-item-award") && !index.includes("Отличник здравоохранения</span>"), "award card without redundant badge");
ok(index.includes("doc-item-live"), "accreditation card");
ok(index.includes("media-list"), "media list");
ok(index.includes("contact-icon-phone") && index.includes("contact-icon-max") && index.includes("contact-icon-wa") && index.includes("contact-icon-mail") && !index.includes("contact-icon-tg"), "contact icons");
ok(index.includes("M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z"), "classic phone handset glyph");
ok(index.includes("M508.211 878.328") && index.includes("M17.472 14.382") && index.includes("icon-tabler") === false && index.includes('viewBox="0 0 22 22"') && index.includes('fill="#FFFFFF"') && css.includes("#3B7BFF") && css.includes("#7B4BFF") && css.includes("#35DC74") && css.includes("#1EB958") && css.includes("#48964C") && css.includes("#357A38") && css.includes("#F48324") && css.includes("#DE610E") && !css.includes("#16A326") && !css.includes("#038712") && !css.includes("#00A152") && !css.includes("#18B866") && !css.includes("#2B6E3A") && !css.includes("#3D8A4E") && !css.includes("#34ADE5") && !css.includes("#1D93D2") && !css.includes("#268268") && !css.includes("#1B5B4A") && !css.includes("#739302") && !index.includes("M16.906 7.224") && !index.includes("M12 3.2c-4.7 0-8.5 3.3-8.5 7.4"), "unified white 22px contact glyphs on brand gradient circles");
ok(css.includes(".icon-btn svg { width: 22px; height: 22px; display: block; }") && css.includes(".contact-icon svg { width: 22px; height: 22px; display: block; }") && css.includes(".contact-icon { flex: none; width: 44px; height: 44px;") && css.includes("border-radius: 50%; overflow: hidden;"), "contact glyphs stay 22px inside circular buttons");
ok(privacy.includes("встроена карта Яндекса") && !privacy.includes("Встроенных виджетов, карт и плееров нет"), "privacy discloses embedded map");
ok(privacy.includes("MAX или WhatsApp") && privacy.includes("Ссылки на MAX, WhatsApp и почту") && !privacy.includes("Telegram"), "privacy lists remaining contact channels");
ok(!index.includes("meta-warn") && !index.includes("meta-tip") && !css.includes("meta-warn") && !js.includes("meta-warn"), "whatsapp card has no meta warning");
ok(!index.includes("legal-note"), "no legal-note warning");
ok(index.includes('id="about"') && index.includes("Обо мне") && index.includes("about-lead") && index.includes("about-work"), "about section");
ok(index.includes('id="library"') && index.includes("library-slider") && index.includes("Нажмите на обложку, чтобы открыть описание.") && index.includes(data.library.lede) && !index.includes("slider-nav") && !index.includes("Прокрутить назад") && !index.includes("Прокрутить вперёд") && !css.includes("slider-nav"), "library section without arrow buttons");
ok(index.includes('class="path-cols"') && index.includes('class="path-col"') && index.includes('class="timeline"') && index.includes("tl-mark") && index.includes("is-now"), "experience timeline");
ok(css.includes(".path-cols { display: grid; gap: 1.6rem; }") && css.includes(".path-cols { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 2rem; align-items: start; }"), "experience timeline is one column on mobile and two columns on desktop");
ok(!index.includes("exp-cols") && !index.includes("path-single") && !index.includes("в одной ленте") && !index.includes("Образование, квалификация и опыт работы.") && !index.includes("<h3>Образование и квалификация</h3>") && !index.includes("<h3>Опыт работы</h3>") && index.includes(`<p class="lede">${data.experience.lede}</p>`), "experience section has a lede and no column subheadings");
ok(index.includes('class="folds"') && index.includes('details class="fold study"') && index.includes("study-title") && index.includes("fold-icon"), "service accordions");
ok(index.includes('data-fancybox="gallery"') && index.includes("/assets/vendor/fancybox/fancybox.css"), "fancybox gallery");
ok(js.includes("Fancybox.bind"), "fancybox init");
ok(index.includes('href="#about"') && index.includes('href="#library"'), "nav about and library");
ok(index.includes("book-dialog"), "book dialog");

for (const item of data.services.items) ok(index.includes(item.title), `service: ${item.title}`);
for (const item of data.documents.items) ok(index.includes(item.title), `document: ${item.title}`);
for (const item of data.library.items) {
  ok(index.includes(item.title), `book: ${item.title}`);
  ok(index.includes(item.cover), `cover: ${item.cover}`);
  ok(bookFiles.includes(item.cover.split("/").pop()), `cover file: ${item.cover}`);
}
ok(data.experience.title === "Образование и опыт" && index.includes("<h2>Образование и опыт</h2>") && !index.includes("Опыт и образование"), "experience heading is Образование и опыт");
ok(data.experience.columns.length === 2, "two experience columns");
for (const column of data.experience.columns) {
  ok(index.includes(`aria-label="${column.title}"`), `timeline column: ${column.title}`);
  for (const item of column.timeline) {
    ok(index.includes(item.year), `timeline year: ${item.year}`);
    if (item.text) ok(index.includes(item.text), `timeline text: ${item.year}`);
    for (const text of item.items || []) ok(index.includes(text), `timeline item: ${text.slice(0, 40)}`);
  }
}

if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}
console.log("public checks ok");
