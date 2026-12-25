import { readFile } from "node:fs/promises";

const root = new URL("..", import.meta.url);
const data = JSON.parse(await readFile(new URL("data/site.json", root), "utf8"));
const index = await readFile(new URL("index.html", root), "utf8");
const privacy = await readFile(new URL("privacy.html", root), "utf8");
const cname = (await readFile(new URL("CNAME", root), "utf8")).trim();
const robots = await readFile(new URL("robots.txt", root), "utf8");
const sitemap = await readFile(new URL("sitemap.xml", root), "utf8");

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
ok(index.includes("role=\"tooltip\""), "whatsapp tooltip");
ok(index.includes(data.contacts.whatsappLegal), "whatsapp legal");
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
ok(index.includes("data-carousel"), "hero carousel");
ok(index.includes("carousel-1.jpg") && index.includes("carousel-4.jpg"), "carousel images");
ok(!index.includes("media-photos"), "no duplicate media gallery");
ok(!index.includes("hero-photo"), "no single hero photo");
ok(index.includes('theme-color" content="#1B5B4A"'), "emerald theme color");
ok(index.includes("doc-item-award"), "award card");
ok(index.includes("doc-item-live"), "accreditation card");
ok(index.includes("media-list"), "media list");
ok(index.includes("contact-icon-phone") && index.includes("contact-icon-max") && index.includes("contact-icon-tg") && index.includes("contact-icon-wa"), "contact icons");
ok(index.includes('class="meta-warn"') && index.includes('data-meta-warn'), "whatsapp warning stays outside the link");

for (const item of data.services.items) ok(index.includes(item), `service: ${item}`);
for (const item of data.documents.items) ok(index.includes(item.title), `document: ${item.title}`);

if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}
console.log("public checks ok");
