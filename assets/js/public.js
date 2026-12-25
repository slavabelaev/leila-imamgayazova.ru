import { Fancybox } from "../vendor/fancybox/fancybox.esm.js";

const nav = document.querySelector(".nav");
const menuButton = document.querySelector("[data-menu]");
function setMenu(open) {
  if (!nav || !menuButton) return;
  nav.classList.toggle("is-open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
}
menuButton?.addEventListener("click", () => {
  setMenu(menuButton.getAttribute("aria-expanded") !== "true");
});
nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

const reducedMotionGlobal = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
document.querySelectorAll("[data-slider]").forEach((root) => {
  const track = root.querySelector(".slider-track");
  if (!track) return;
  const behavior = reducedMotionGlobal ? "auto" : "smooth";
  const step = (direction) => track.scrollBy({ left: direction * Math.round(track.clientWidth * 0.8), behavior });
  root.querySelector("[data-prev]")?.addEventListener("click", () => step(-1));
  root.querySelector("[data-next]")?.addEventListener("click", () => step(1));
  track.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") { event.preventDefault(); step(1); }
    if (event.key === "ArrowLeft") { event.preventDefault(); step(-1); }
  });
});

if (window.Fancybox || Fancybox) {
  Fancybox.bind('[data-fancybox="gallery"]', {
    Carousel: { infinite: true },
    Hash: false,
    Thumbs: false
  });
}

const heroActions = document.querySelector("#hero .hero-actions");
const dock = document.querySelector(".dock");
if (heroActions && dock && "IntersectionObserver" in window) {
  const navBar = document.querySelector(".nav");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.body.classList.add("dock-controlled");
  dock.classList.add("dock-instant");
  const headerOffset = () => (navBar ? Math.ceil(navBar.getBoundingClientRect().height) : 0);
  const syncDockSpace = () => {
    const shown = !dock.classList.contains("is-hidden") && getComputedStyle(dock).display !== "none";
    document.documentElement.style.setProperty("--dock", shown ? `${dock.offsetHeight}px` : "0px");
  };
  const applyDock = (heroVisible) => {
    dock.classList.toggle("is-hidden", heroVisible);
    dock.setAttribute("aria-hidden", heroVisible ? "true" : "false");
    dock.toggleAttribute("inert", heroVisible);
    document.body.classList.toggle("dock-on", !heroVisible);
    document.documentElement.classList.toggle("dock-off", heroVisible);
    syncDockSpace();
  };
  window.addEventListener("resize", syncDockSpace);
  const heroVisibleNow = () => {
    const rect = heroActions.getBoundingClientRect();
    return rect.bottom > headerOffset() && rect.top < window.innerHeight && rect.right > 0 && rect.left < window.innerWidth;
  };
  applyDock(heroVisibleNow());
  const observer = new IntersectionObserver(([entry]) => {
    applyDock(entry.isIntersecting);
  }, { threshold: 0, rootMargin: `-${headerOffset()}px 0px 0px 0px` });
  observer.observe(heroActions);
  if (!reducedMotion) requestAnimationFrame(() => dock.classList.remove("dock-instant"));
}

function outsidePanel(event, panel) {
  const rect = panel.getBoundingClientRect();
  return event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
}

function bindBackdrop(dialog) {
  const panel = dialog.querySelector(".sheet-panel");
  let downOutside = false;
  dialog.addEventListener("pointerdown", (event) => {
    downOutside = outsidePanel(event, panel);
  });
  dialog.addEventListener("pointerup", (event) => {
    const upOutside = outsidePanel(event, panel);
    if (downOutside && upOutside && dialog.open) {
      const stopClick = (clickEvent) => {
        clickEvent.preventDefault();
        clickEvent.stopPropagation();
        document.removeEventListener("click", stopClick, true);
      };
      document.addEventListener("click", stopClick, true);
      dialog.close();
    }
    downOutside = false;
  });
  dialog.addEventListener("pointercancel", () => {
    downOutside = false;
  });
}

const docSheet = document.getElementById("doc-sheet");
const docSheetClose = document.getElementById("doc-sheet-close");
let docOpener = null;

function setFact(id, value) {
  const node = document.getElementById(id);
  if (!node) return;
  node.textContent = value;
  node.parentElement.hidden = !value;
}

function fillDocSheet(button) {
  const text = (name) => button.dataset[name] || "";
  document.getElementById("doc-sheet-type").textContent = text("type");
  document.getElementById("doc-sheet-title").textContent = text("fullTitle");
  setFact("doc-sheet-org", text("org"));
  setFact("doc-sheet-city", text("city"));
  setFact("doc-sheet-period", text("period"));
  setFact("doc-sheet-hours", text("hours"));
  document.getElementById("doc-sheet-text").textContent = text("description");
}

function openDocSheet(button) {
  if (!docSheet) return;
  docOpener = button;
  fillDocSheet(button);
  document.documentElement.classList.add("doc-open");
  if (!docSheet.open) docSheet.showModal();
  document.getElementById("doc-sheet-title")?.focus({ preventScroll: true });
}

document.querySelectorAll("[data-document]").forEach((button) => {
  let startX = 0;
  let startY = 0;
  let dragged = false;
  button.addEventListener("pointerdown", (event) => {
    startX = event.clientX;
    startY = event.clientY;
    dragged = false;
  });
  button.addEventListener("pointermove", (event) => {
    if (Math.hypot(event.clientX - startX, event.clientY - startY) > 10) dragged = true;
  });
  button.addEventListener("click", () => {
    if (dragged) {
      dragged = false;
      return;
    }
    openDocSheet(button);
  });
});

const bookDialog = document.getElementById("book-dialog");
const bookDialogClose = document.getElementById("book-dialog-close");
let bookOpener = null;

function openBookDialog(button) {
  if (!bookDialog) return;
  const img = document.getElementById("book-dialog-img");
  img.src = button.dataset.image || "";
  img.alt = button.dataset.title || "";
  document.getElementById("book-dialog-author").textContent = button.dataset.author || "";
  document.getElementById("book-dialog-title").textContent = button.dataset.title || "";
  document.getElementById("book-dialog-edition").textContent = button.dataset.edition || "";
  document.getElementById("book-dialog-why").textContent = button.dataset.why || "";
  document.getElementById("book-dialog-publisher").textContent = button.dataset.publisher || "";
  bookOpener = button;
  document.documentElement.classList.add("doc-open");
  if (!bookDialog.open) bookDialog.showModal();
  document.getElementById("book-dialog-title")?.focus({ preventScroll: true });
}

document.querySelectorAll(".book").forEach((button) => {
  let startX = 0;
  let startY = 0;
  let dragged = false;
  button.addEventListener("pointerdown", (event) => {
    startX = event.clientX;
    startY = event.clientY;
    dragged = false;
  });
  button.addEventListener("pointermove", (event) => {
    if (Math.hypot(event.clientX - startX, event.clientY - startY) > 10) dragged = true;
  });
  button.addEventListener("click", () => {
    if (dragged) {
      dragged = false;
      return;
    }
    openBookDialog(button);
  });
});

bookDialogClose?.addEventListener("click", () => bookDialog?.close());
if (bookDialog) bindBackdrop(bookDialog);
bookDialog?.addEventListener("close", () => {
  document.documentElement.classList.remove("doc-open");
  const opener = bookOpener;
  bookOpener = null;
  opener?.focus();
});

const carousel = document.querySelector("[data-carousel]");
if (carousel) {
  const track = carousel.querySelector(".hero-carousel-track");
  const slides = [...carousel.querySelectorAll(".hero-slide")];
  const dots = [...carousel.querySelectorAll(".hero-carousel-dots button")];
  const prev = carousel.querySelector("[data-prev]");
  const next = carousel.querySelector("[data-next]");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const indexNow = () => {
    const width = track.clientWidth || 1;
    return Math.max(0, Math.min(slides.length - 1, Math.round(track.scrollLeft / width)));
  };
  const sync = (index = indexNow()) => {
    dots.forEach((dot, i) => {
      if (i === index) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    });
  };
  const go = (index) => {
    const nextIndex = (index + slides.length) % slides.length;
    track.scrollTo({ left: nextIndex * track.clientWidth, behavior: reducedMotion ? "auto" : "smooth" });
    sync(nextIndex);
  };
  prev?.addEventListener("click", () => go(indexNow() - 1));
  next?.addEventListener("click", () => go(indexNow() + 1));
  dots.forEach((dot, i) => dot.addEventListener("click", () => go(i)));
  track.addEventListener("scroll", () => sync(), { passive: true });
  track.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      go(indexNow() + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(indexNow() - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      go(0);
    } else if (event.key === "End") {
      event.preventDefault();
      go(slides.length - 1);
    }
  });
  window.addEventListener("resize", () => {
    const index = indexNow();
    track.scrollTo({ left: index * track.clientWidth, behavior: "auto" });
    sync(index);
  });
}

const mapFrame = document.querySelector("[data-map-guard]");
if (mapFrame) {
  const guard = mapFrame.querySelector(".map-guard");
  const lock = mapFrame.querySelector(".map-lock");
  let ignoreScrollUntil = 0;
  const setMapActive = (active) => {
    mapFrame.classList.toggle("is-active", active);
    if (guard) {
      guard.setAttribute("aria-pressed", String(active));
      guard.tabIndex = active ? -1 : 0;
    }
    if (lock) lock.hidden = !active;
    if (active) ignoreScrollUntil = Date.now() + 450;
  };
  guard?.addEventListener("click", () => setMapActive(true));
  lock?.addEventListener("click", () => setMapActive(false));
  document.addEventListener("pointerdown", (event) => {
    if (!mapFrame.classList.contains("is-active")) return;
    if (!mapFrame.contains(event.target)) setMapActive(false);
  });
  window.addEventListener("scroll", () => {
    if (Date.now() < ignoreScrollUntil) return;
    if (mapFrame.classList.contains("is-active")) setMapActive(false);
  }, { passive: true });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mapFrame.classList.contains("is-active")) setMapActive(false);
  });
}

docSheetClose?.addEventListener("click", () => docSheet?.close());
if (docSheet) bindBackdrop(docSheet);
docSheet?.addEventListener("close", () => {
  document.documentElement.classList.remove("doc-open");
  const opener = docOpener;
  docOpener = null;
  opener?.focus();
});
