// ===== Helpers
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const yearEl = $("#year");
yearEl.textContent = new Date().getFullYear();

// ===== Mobile drawer
const burger = $("#burger");
const drawer = $("#drawer");
const drawerClose = $("#drawerClose");

function openDrawer(){
  drawer.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
  burger.setAttribute("aria-expanded", "true");
}
function closeDrawer(){
  drawer.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
  burger.setAttribute("aria-expanded", "false");
}
burger.addEventListener("click", () => {
  const expanded = burger.getAttribute("aria-expanded") === "true";
  expanded ? closeDrawer() : openDrawer();
});
drawerClose.addEventListener("click", closeDrawer);
$$(".drawerLink").forEach(a => a.addEventListener("click", closeDrawer));

// ===== Reveal on scroll
const revealEls = $$(".reveal");
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if(e.isIntersecting) e.target.classList.add("visible");
  });
}, { threshold: 0.12 });

revealEls.forEach(el => io.observe(el));

// ===== Active nav highlight
const sections = ["about", "skills", "projects", "services", "contact"]
  .map(id => document.getElementById(id));

const navLinks = $$(".navLink");
function setActiveNav(id){
  navLinks.forEach(a => {
    const href = a.getAttribute("href") || "";
    a.classList.toggle("active", href === `#${id}`);
  });
}

const secIO = new IntersectionObserver((entries) => {
  const visible = entries.filter(e => e.isIntersecting)
    .sort((a,b) => b.intersectionRatio - a.intersectionRatio)[0];
  if(visible?.target?.id) setActiveNav(visible.target.id);
}, { threshold: [0.15, 0.25, 0.35] });

sections.forEach(s => s && secIO.observe(s));

// ===== Carousel (buttons + dots + swipe)
const track = $("#track");
const slides = $$(".slide", track);
const prevBtn = $("#prevBtn");
const nextBtn = $("#nextBtn");
const dotsWrap = $("#dots");

let index = 0;
let startX = 0;
let isDragging = false;

function renderDots(){
  dotsWrap.innerHTML = "";
  slides.forEach((_, i) => {
    const b = document.createElement("button");
    b.className = "dotBtn" + (i === index ? " active" : "");
    b.setAttribute("aria-label", `Go to slide ${i + 1}`);
    b.addEventListener("click", () => goTo(i));
    dotsWrap.appendChild(b);
  });
}

function goTo(i){
  index = (i + slides.length) % slides.length;
  track.style.transform = `translateX(-${index * 100}%)`;
  $$(".dotBtn", dotsWrap).forEach((d, di) => d.classList.toggle("active", di === index));
}

prevBtn.addEventListener("click", () => goTo(index - 1));
nextBtn.addEventListener("click", () => goTo(index + 1));

renderDots();
goTo(0);

// Touch swipe (mobile)
track.addEventListener("pointerdown", (e) => {
  isDragging = true;
  startX = e.clientX;
  track.setPointerCapture(e.pointerId);
});

track.addEventListener("pointerup", (e) => {
  if(!isDragging) return;
  isDragging = false;
  const dx = e.clientX - startX;
  const threshold = 45;
  if(dx > threshold) goTo(index - 1);
  else if(dx < -threshold) goTo(index + 1);
});

track.addEventListener("pointercancel", () => { isDragging = false; });

// ===== Contact form (demo handler)
const contactForm = $("#contactForm");
const formNote = $("#formNote");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  formNote.textContent = "Message captured locally (demo). Connect this to EmailJS / Formspree / your backend API.";
  contactForm.reset();
});
