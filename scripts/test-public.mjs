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

const failures = [];
function ok(cond, message) {
  if (!cond) failures.push(message);
}

ok(cname === "leila-imamgayazova.ru", "CNAME");
ok(index.includes(data.person.fullName) || index.includes("Имамгаязова"), "hero name");
ok(index.includes(data.person.role), "hero role");
ok(index.includes("tel:+79174742032"), "phone href");
ok(index.includes("https://max.ru/+79174742032"), "max href");
ok(index.includes("https://t.me/+79174742032"), "telegram href");
ok(index.includes("https://wa.me/79174742032"), "whatsapp href");
ok(data.contacts.email === "imamghaiazova63@mail.ru" && data.contacts.emailHref === "mailto:imamghaiazova63@mail.ru", "email in site data");
ok(index.includes("mailto:imamghaiazova63@mail.ru") && index.includes("imamghaiazova63@mail.ru"), "email href");
ok((index.match(/icon-btn-mail/g) || []).length === 2, "email icon in hero and dock");
ok(index.includes("contact-icon-mail") && index.includes("Почта"), "email contact card");
ok((index.match(/class="contact-arrow"/g) || []).length === 5, "arrows on all contact cards");
ok(css.includes(".contact-arrow") && css.includes("translateX(3px)") && css.includes("#E66C12"), "contact arrow and mail styles");
ok(index.includes("Действует"), "accreditation badge");
ok(index.includes(data.documents.caption), "documents caption");
ok(index.includes(data.footer.copy), "footer copy");
ok(index.includes("/privacy.html"), "privacy link");
ok(!index.includes("<form"), "no forms");
ok(!index.toLowerCase().includes("резюме"), "no resume");
ok(!index.includes(".pdf"), "no pdf");
ok(privacy.includes("152-ФЗ"), "privacy 152-FZ");
ok(privacy.includes("не собирает персональные данные") || privacy.includes("Сайт не собирает персональные данные"), "privacy no collection");
ok(robots.includes("https://leila-imamgayazova.ru/sitemap.xml"), "robots sitemap");
ok(sitemap.includes("https://leila-imamgayazova.ru/privacy.html"), "sitemap privacy");
ok(data.services.items.length === 6, "six services");
ok(data.documents.items.length === 9, "nine documents");
ok(data.person.carousel.length === 4, "four carousel slides");
ok(data.library.items.length === 12, "twelve library books");
const libraryAuthors = data.library.items.map((item) => item.author).join(" | ");
ok(/Аветисов/.test(libraryAuthors) && /Сомов/.test(libraryAuthors) && /Катаргин/.test(libraryAuthors) && /Бржеск/.test(libraryAuthors) && /Нестеров/.test(libraryAuthors), "library authors are Russian ophthalmologists");
ok(!/Kanski|Kansky|Taylor|Hoyt|Shinder|Wills|Loskutov|Davies|Кански|Тейлор|Шиндер|Уиллс|Лоскутов/i.test(JSON.stringify(data.library)), "library has no foreign or translated titles");
const bookFiles = (await readdir(new URL("assets/img/books/", root))).filter((name) => !name.startsWith("."));
ok(bookFiles.length === 12, "twelve local book covers");
ok(index.includes("data-carousel"), "hero carousel");
ok(index.includes("carousel-1.jpg") && index.includes("carousel-4.jpg"), "carousel images");
ok(!index.includes("media-photos"), "no duplicate media gallery");
ok(!index.includes("hero-photo"), "no single hero photo");
ok(index.includes('theme-color" content="#1B5B4A"'), "emerald theme color");
ok(index.includes("doc-item-award"), "award card");
ok(index.includes("doc-item-live"), "accreditation card");
ok(index.includes("media-list"), "media list");
ok(index.includes("contact-icon-phone") && index.includes("contact-icon-max") && index.includes("contact-icon-tg") && index.includes("contact-icon-wa") && index.includes("contact-icon-mail"), "contact icons");
ok(!index.includes("meta-warn") && !index.includes("meta-tip") && !css.includes("meta-warn") && !js.includes("meta-warn"), "whatsapp card has no meta warning");
ok(!index.includes("legal-note"), "no legal-note warning");
ok(index.includes('id="about"') && index.includes("Обо мне") && index.includes("about-lead") && index.includes("about-work"), "about section");
ok(index.includes('id="library"') && index.includes("library-slider") && index.includes("Нажмите на обложку"), "library section");
ok(index.includes('class="path-single"') && index.includes('class="timeline"') && index.includes("tl-mark") && index.includes("is-now"), "experience timeline");
ok(!index.includes("exp-cols"), "no two-column experience list");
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
for (const item of data.experience.timeline) {
  ok(index.includes(item.year), `timeline year: ${item.year}`);
  if (item.text) ok(index.includes(item.text), `timeline text: ${item.year}`);
  for (const text of item.items || []) ok(index.includes(text), `timeline item: ${text.slice(0, 40)}`);
}

if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}
console.log("public checks ok");
