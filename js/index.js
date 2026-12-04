const cover = document.querySelector("#cover");
const portfolio = document.querySelector("#portfolio");
const pager = document.querySelector(".pager");
const pages = Array.from(document.querySelectorAll(".deck-page"));
const previousButton = document.querySelector("#previous");
const nextButton = document.querySelector("#next");
const chest = document.querySelector("#chest");
const modal = document.querySelector("#project-modal");
const navLinks = Array.from(document.querySelectorAll(".primary-nav .nav-link"));
let activePage = 0;
let previousFocus = null;

const projects = {
  teduh: {
    category: "Product design · 2025",
    title: "Ruang Teduh",
    description: "Konsep jurnal digital yang memberi ruang untuk mencatat suasana hati tanpa tekanan. Fokusnya: alur yang sederhana, bahasa yang hangat, dan kebiasaan kecil yang terasa mungkin dilakukan.",
    tags: ["UX research", "Mobile app", "Prototyping"],
    url: ""
  },
  senja: {
    category: "Brand & web · 2024",
    title: "Senja Studio",
    description: "Arah identitas visual dan situs untuk studio keramik rumahan. Sistem visualnya memadukan warna tanah, fotografi benda, dan tata letak editorial.",
    tags: ["Art direction", "Web design", "Frontend"],
    url: ""
  },
  jejak: {
    category: "Web application · 2024",
    title: "Jejak Kota",
    description: "Eksplorasi peta lokal untuk menemukan kedai, toko buku, dan sudut kota berdasarkan rekomendasi orang yang tinggal di sana.",
    tags: ["Product design", "Interaction", "React"],
    url: ""
  },
  aksara: {
    category: "Editorial · 2023",
    title: "Aksara Lokal",
    description: "Konsep arsip digital untuk cerita, istilah, dan ekspresi lokal. Dirancang sebagai ruang baca yang ringan dan mudah dijelajahi.",
    tags: ["Editorial design", "Research", "Web"],
    url: ""
  }
};

function updatePrimaryNav(activeSection) {
  navLinks.forEach((link) => {
    const isActive = link.dataset.navSection === activeSection;
    link.classList.toggle("is-active", isActive);
    if (isActive) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}

function showPage(index, navSection = null) {
  if (index < 0) {
    portfolio.classList.remove("is-active");
    pager.hidden = true;
    cover.classList.remove("is-leaving");
    cover.setAttribute("aria-hidden", "false");
    updatePrimaryNav(null);
    document.querySelector("#enter").focus();
    return;
  }
  activePage = Math.max(0, Math.min(pages.length - 1, index));
  portfolio.classList.add("is-active");
  pager.hidden = false;
  cover.classList.add("is-leaving");
  cover.setAttribute("aria-hidden", "true");
  pages.forEach((page, pageIndex) => {
    page.hidden = pageIndex !== activePage;
  });
  const defaultNavSection = {
    0: "home",
    1: "about",
    2: "skills",
    3: "experience",
    5: "contact"
  }[activePage] || null;
  updatePrimaryNav(navSection || defaultNavSection);
  previousButton.disabled = false;
  nextButton.disabled = activePage === pages.length - 1;
  window.scrollTo({ top: 0, behavior: "instant" });
}

document.querySelector("#enter").addEventListener("click", () => showPage(0));
document.querySelectorAll(".masthead [data-page-target]").forEach((button) => {
  button.addEventListener("click", () => {
    showPage(Number(button.dataset.pageTarget), button.dataset.navSection);
  });
});
previousButton.addEventListener("click", () => showPage(activePage - 1));
nextButton.addEventListener("click", () => showPage(activePage + 1));
document.querySelector("#wordmark").addEventListener("click", (event) => {
  event.preventDefault();
  showPage(-1);
});

document.querySelector("#contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const name = String(formData.get("name"));
  const email = String(formData.get("email"));
  const message = String(formData.get("message"));
  const subject = `Pesan portofolio dari ${name}`;
  const body = `Halo Shofwa,\n\n${message}\n\nDari: ${name}\nEmail: ${email}`;
  window.location.href = `mailto:sofwatunisa7@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

document.querySelectorAll("[data-project]").forEach((button) => {
  button.addEventListener("click", () => {
    const project = projects[button.dataset.project];
    if (!project) return;
    previousFocus = button;
    document.querySelector("#modal-category").textContent = project.category;
    document.querySelector("#modal-title").textContent = project.title;
    document.querySelector("#modal-description").textContent = project.description;
    document.querySelector("#modal-tags").replaceChildren(...project.tags.map((tag) => {
      const item = document.createElement("span");
      item.textContent = tag;
      return item;
    }));
    const projectLink = document.querySelector("#modal-link");
    projectLink.hidden = false;
    projectLink.href = project.url || `project.html?project=${encodeURIComponent(button.dataset.project)}`;
    projectLink.firstChild.textContent = project.url ? "Buka tampilan proyek " : "Buka website konsep ";
    modal.hidden = false;
    document.querySelector("#modal-close").focus();
  });
});

function closeProjectModal() {
  modal.hidden = true;
  if (previousFocus) previousFocus.focus();
}
document.querySelector("#modal-close").addEventListener("click", closeProjectModal);
modal.addEventListener("click", (event) => {
  if (event.target === modal) closeProjectModal();
});
document.addEventListener("keydown", (event) => {
  if (!modal.hidden && event.key === "Escape") closeProjectModal();
  if (portfolio.classList.contains("is-active") && modal.hidden && !event.altKey && !event.ctrlKey && !event.metaKey) {
    if (event.key === "ArrowRight" && activePage < pages.length - 1) showPage(activePage + 1);
    if (event.key === "ArrowLeft") showPage(activePage - 1);
  }
});

chest.addEventListener("click", () => {
  const isOpen = chest.classList.toggle("is-open");
  chest.setAttribute("aria-pressed", String(isOpen));
  chest.setAttribute("aria-label", isOpen ? "Tutup peti keahlian" : "Buka peti keahlian");
  chest.querySelector(".chest-hint").textContent = isOpen ? "peti terbuka · ketuk untuk menutup" : "ketuk untuk membuka";
});

const portrait = document.querySelector("#portrait");
const portraitImage = portrait.querySelector("img");
const photoInput = document.querySelector("#photo-upload");
const photoStatus = document.querySelector("#photo-status");
let activePhotoUrl = "";
portraitImage.addEventListener("load", () => {
  portrait.classList.add("has-photo");
  photoStatus.textContent = "FOTO TERPASANG";
});
portraitImage.addEventListener("error", () => {
  portrait.classList.remove("has-photo");
  photoStatus.textContent = "BELUM ADA FOTO";
});
photoInput.addEventListener("change", () => {
  const file = photoInput.files && photoInput.files[0];
  if (!file) return;
  if (!file.type.startsWith("image/")) {
    photoStatus.textContent = "Pilih file gambar";
    photoInput.value = "";
    return;
  }
  if (activePhotoUrl) URL.revokeObjectURL(activePhotoUrl);
  activePhotoUrl = URL.createObjectURL(file);
  portraitImage.src = activePhotoUrl;
});

const cursorGlow = document.querySelector(".cursor-glow");
const cursorMedia = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
if (cursorGlow && cursorMedia.matches) {
  let trailTimeout;
  window.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse") return;
    const movementX = event.movementX || 0;
    const movementY = event.movementY || 0;
    const trailWidth = Math.min(84, Math.hypot(movementX, movementY) * 2.5);
    const angle = Math.atan2(movementY, movementX);
    cursorGlow.style.setProperty("--trail-width", `${trailWidth}px`);
    cursorGlow.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) rotate(${angle}rad)`;
    cursorGlow.classList.add("is-visible");
    clearTimeout(trailTimeout);
    trailTimeout = window.setTimeout(() => cursorGlow.style.setProperty("--trail-width", "0px"), 130);
  }, { passive: true });
  window.addEventListener("pointerleave", () => cursorGlow.classList.remove("is-visible"));
  document.addEventListener("pointerover", (event) => {
    if (!(event.target instanceof Element)) return;
    cursorGlow.classList.toggle("is-interactive", Boolean(event.target.closest("a, button, input, textarea")));
  });
}
