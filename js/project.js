const studies = {
  teduh: {
    title: "Ruang Teduh", category: "Product design · Concept study",
    intro: "Jurnal digital untuk membuat kebiasaan berhenti sejenak terasa sederhana. Bukan untuk menilai hari, hanya memberi tempat kecil untuk mengenalinya.",
    role: "Product design", challenge: "Membuat ruang aman", focus: "Ritual yang ringan",
    note: "Satu pertanyaan yang baik kadang lebih berarti daripada sepuluh fitur baru."
  },
  senja: {
    title: "Senja Studio", category: "Brand & web · Concept study",
    intro: "Sebuah rumah digital untuk studio keramik kecil—menyimpan cerita tangan, tanah, dan benda yang dibuat perlahan.",
    role: "Art direction", challenge: "Membawa rasa material", focus: "Cerita yang hangat",
    note: "Benda buatan tangan punya karakter; ruang digitalnya sebaiknya memberi tempat untuk karakter itu."
  },
  jejak: {
    title: "Jejak Kota", category: "Web application · Concept study",
    intro: "Peta untuk menemukan tempat-tempat lokal dari cerita warga, bukan sekadar daftar tempat paling ramai.",
    role: "UX & interaction", challenge: "Menemukan hal lokal", focus: "Peta berbasis cerita",
    note: "Kota terasa lebih dekat ketika orang-orangnya ikut bercerita."
  },
  aksara: {
    title: "Aksara Lokal", category: "Editorial · Concept study",
    intro: "Arsip digital kecil untuk kata, cerita, dan ungkapan yang hidup di sekitar kita dan layak diteruskan.",
    role: "Editorial design", challenge: "Merawat banyak suara", focus: "Baca dan temukan",
    note: "Bahasa tumbuh dari orang-orang yang menggunakannya setiap hari."
  }
};
const key = new URLSearchParams(location.search).get("project") || "teduh";
const project = studies[key] || studies.teduh;
document.body.dataset.project = studies[key] ? key : "teduh";
document.title = `${project.title} — Project study`;
document.querySelector("#project-title").textContent = project.title;
document.querySelector("#project-kicker").textContent = project.category;
document.querySelector("#project-intro").textContent = project.intro;
document.querySelector("#project-role").textContent = project.role;
document.querySelector("#project-challenge").textContent = project.challenge;
document.querySelector("#project-focus").textContent = project.focus;
document.querySelector("#project-note").textContent = project.note;
