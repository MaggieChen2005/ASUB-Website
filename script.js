import { board, events, greetings, photos } from "./src/data.js";
import { filterBoard, filterEvents, initials, pages, resolveRoute, wrapIndex } from "./src/logic.js";

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
document.documentElement.classList.add("js");
$("#year").textContent = new Date().getFullYear();

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function watchImage(image) {
  const refresh = () => image.classList.toggle("image-missing", image.complete && image.naturalWidth === 0);
  image.addEventListener("load", refresh);
  image.addEventListener("error", refresh);
  refresh();
}
$$("[data-media] img").forEach(watchImage);

function makeMedia(className, src, alt, fallback) {
  const wrapper = element("div", className + " media");
  wrapper.dataset.media = "";
  const placeholder = element("span", "photo-fallback", fallback);
  placeholder.setAttribute("aria-hidden", "true");
  const image = element("img");
  image.alt = alt;
  image.loading = "lazy";
  watchImage(image);
  image.src = src;
  wrapper.append(placeholder, image);
  return wrapper;
}

// Hash-based navigation supports deep links, back/forward, and every internal CTA.
const menu = $(".menu-toggle");
const nav = $("#nav-links");
let currentPage;
function setMenu(open) {
  nav.classList.toggle("is-open", open);
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}
menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menu.focus();
  }
});

function renderRoute({ focus = false } = {}) {
  const route = resolveRoute(location.hash);
  currentPage = route;
  for (const page of pages) document.getElementById(page).hidden = page !== route;
  $$(".nav-links a[href^='#']").forEach(link => {
    if (link.hash === "#" + route) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  document.title = route === "home" ? "Asian Student Union Board | Purdue University" : route[0].toUpperCase() + route.slice(1) + " | Purdue ASUB";
  setMenu(false);
  if (route === "events") {
    const frame = $(".calendar-wrapper iframe");
    if (!frame.hasAttribute("src")) frame.src = frame.dataset.src;
  }
  if (focus) {
    window.scrollTo({ top: 0, behavior: "instant" });
    $("#" + route + "-title").focus({ preventScroll: true });
  }
  updateGreetingTimer();
  updateCarouselTimer();
}

// Same-page links keep working even when the hash has not changed.
$(".skip-link").addEventListener("click", event => {
  event.preventDefault();
  $("#main").focus();
});
document.addEventListener("click", event => {
  const link = event.target.closest("a[href^='#']");
  if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const route = link.hash.slice(1);
  if (!pages.includes(route)) return;
  event.preventDefault();
  if (location.hash !== link.hash) location.hash = route;
  else renderRoute({ focus: true });
});
window.addEventListener("hashchange", () => {
  if (location.hash === "#main") return;
  renderRoute({ focus: true });
});

// Rotating multilingual greetings respect reduced motion and explicit pause.
let greetingIndex = 0;
let greetingPlaying = !motion.matches;
let greetingTimer;
const greetingToggle = $("#greeting-toggle");
function updateGreetingTimer() {
  clearInterval(greetingTimer);
  greetingToggle.textContent = greetingPlaying ? "Pause" : "Play";
  greetingToggle.setAttribute("aria-label", (greetingPlaying ? "Pause" : "Play") + " rotating greetings");
  if (greetingPlaying && currentPage === "home" && !document.hidden) {
    greetingTimer = setInterval(() => {
      greetingIndex = wrapIndex(greetingIndex + 1, greetings.length);
      const [lang, text] = greetings[greetingIndex];
      $("#greeting").lang = lang;
      $("#greeting").textContent = text;
    }, 3200);
  }
}
greetingToggle.addEventListener("click", () => {
  greetingPlaying = !greetingPlaying;
  updateGreetingTimer();
});

// Gallery: manual by default; opt-in autoplay stops while hidden, hovered or focused.
const carousel = $("#gallery");
const carouselImage = $("#carousel-image");
let photoIndex = 0;
let carouselPlaying = false;
let carouselTimer;
let carouselHovered = false;
let carouselFocused = false;
const dots = photos.map((_, index) => {
  const dot = element("button");
  dot.type = "button";
  dot.setAttribute("aria-label", "Show photo " + (index + 1));
  dot.addEventListener("click", () => showPhoto(index));
  $("#carousel-dots").append(dot);
  return dot;
});
function showPhoto(index) {
  photoIndex = wrapIndex(index, photos.length);
  carouselImage.classList.remove("image-missing");
  carouselImage.src = photos[photoIndex].src;
  carouselImage.alt = photos[photoIndex].alt;
  $("#photo-count").textContent = (photoIndex + 1) + " / " + photos.length;
  dots.forEach((dot, i) => {
    if (i === photoIndex) dot.setAttribute("aria-current", "true");
    else dot.removeAttribute("aria-current");
  });
}
function updateCarouselTimer() {
  clearInterval(carouselTimer);
  $("#carousel-toggle").textContent = carouselPlaying ? "Pause" : "Play";
  $("#carousel-toggle").setAttribute("aria-label", carouselPlaying ? "Pause slideshow" : "Play slideshow");
  $("#photo-count").setAttribute("aria-live", carouselPlaying ? "off" : "polite");
  if (carouselPlaying && currentPage === "home" && !document.hidden && !carouselHovered && !carouselFocused) {
    carouselTimer = setInterval(() => showPhoto(photoIndex + 1), 5000);
  }
}
$("#prev-photo").addEventListener("click", () => showPhoto(photoIndex - 1));
$("#next-photo").addEventListener("click", () => showPhoto(photoIndex + 1));
$("#carousel-toggle").addEventListener("click", () => {
  carouselPlaying = !carouselPlaying;
  updateCarouselTimer();
});
carousel.addEventListener("keydown", event => {
  if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
  event.preventDefault();
  showPhoto(photoIndex + (event.key === "ArrowRight" ? 1 : -1));
});
carousel.addEventListener("pointerenter", () => { carouselHovered = true; updateCarouselTimer(); });
carousel.addEventListener("pointerleave", () => { carouselHovered = false; updateCarouselTimer(); });
carousel.addEventListener("focusin", () => { carouselFocused = true; updateCarouselTimer(); });
carousel.addEventListener("focusout", event => {
  if (!carousel.contains(event.relatedTarget)) { carouselFocused = false; updateCarouselTimer(); }
});
document.addEventListener("visibilitychange", () => { updateCarouselTimer(); updateGreetingTimer(); });
motion.addEventListener("change", event => {
  if (event.matches) { carouselPlaying = false; greetingPlaying = false; }
  updateCarouselTimer();
  updateGreetingTimer();
});
showPhoto(0);

// Shared card rendering keeps the home and events pages consistent.
const dialog = $("#event-dialog");
let dialogTrigger;
function openEvent(event, trigger) {
  dialogTrigger = trigger;
  $("#dialog-category").textContent = event.type;
  $("#dialog-title").textContent = event.title;
  $("#dialog-description").textContent = event.description;
  $(".dialog-media .photo-fallback").textContent = event.title;
  const image = $("#dialog-image");
  image.classList.remove("image-missing");
  image.src = event.image;
  image.alt = event.title + " event photo";
  dialog.showModal();
  $("#close-dialog").focus();
}
$("#close-dialog").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});
dialog.addEventListener("close", () => {
  if (dialogTrigger?.isConnected && !dialogTrigger.closest("[hidden]")) dialogTrigger.focus();
});
$("#dialog-calendar").addEventListener("click", event => {
  event.preventDefault();
  event.stopPropagation();
  dialog.close();
  const openCalendar = () => {
    renderRoute();
    $(".calendar-section").scrollIntoView({ behavior: motion.matches ? "instant" : "smooth" });
    $(".calendar-section a.button").focus({ preventScroll: true });
  };
  if (location.hash !== "#events") {
    window.addEventListener("hashchange", openCalendar, { once: true });
    location.hash = "events";
  } else openCalendar();
});

function eventCard(event) {
  const card = element("article", "event-card");
  const content = element("div", "event-content");
  const button = element("button", null, "Event details →");
  button.type = "button";
  button.setAttribute("aria-label", "Details about " + event.title);
  button.addEventListener("click", () => openEvent(event, button));
  content.append(element("span", "category", event.type), element("h3", null, event.title), element("p", null, event.description), button);
  card.append(makeMedia("event-image", event.image, event.title + " event photo", event.title), content);
  return card;
}
$("#featured-grid").replaceChildren(...events.map(eventCard));

function setupFilters(container, options, onChange) {
  const buttons = options.map(option => {
    const button = element("button", null, option);
    button.type = "button";
    button.setAttribute("aria-pressed", "false");
    button.addEventListener("click", () => { select(option); onChange(option); });
    container.append(button);
    return button;
  });
  function select(value) {
    buttons.forEach(button => button.setAttribute("aria-pressed", String(button.textContent === value)));
  }
  select(options[0]);
  return select;
}

let eventCategory = "All";
function renderEvents() {
  const results = filterEvents(events, eventCategory);
  $("#event-grid").replaceChildren(...results.map(eventCard));
  $("#event-count").textContent = results.length + (results.length === 1 ? " event" : " events");
}
setupFilters($("#event-filters"), ["All", ...new Set(events.map(event => event.type))], option => { eventCategory = option; renderEvents(); });
renderEvents();

// Search and category filters share one state and update the directory.
let boardGroup = "All";
const boardSearch = $("#board-search");

function boardCard(member) {
  const card = element("article", "board-card");
  const link = element("a", null, member.email ? "Email " + member.name.split(" ")[0] + " ↗" : "Contact ASUB ↗");
  link.href = "mailto:" + (member.email || "purdueasub@gmail.com");
  card.append(makeMedia("board-avatar", member.image, "Photo of " + member.name, initials(member.name)), element("h3", null, member.name), element("p", "role", member.role), link);
  return card;
}
function renderBoard() {
  const results = filterBoard(board, boardSearch.value, boardGroup);
  $("#board-grid").replaceChildren(...results.map(boardCard));
  $("#board-count").textContent = results.length + (results.length === 1 ? " board member" : " board members");
  $("#board-empty").hidden = results.length !== 0;
}
const selectBoardGroup = setupFilters($("#board-filters"), ["All", ...new Set(board.map(member => member.group))], option => { boardGroup = option; renderBoard(); });
boardSearch.addEventListener("input", renderBoard);
$("#clear-search").addEventListener("click", () => {
  boardSearch.value = "";
  boardGroup = "All";
  selectBoardGroup("All");
  renderBoard();
  boardSearch.focus();
});
renderBoard();
renderRoute();
