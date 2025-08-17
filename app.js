// --- Simple data demo (replace with your real data or fetch from API) ---
const data = [
  {
    id: 1,
    title: "SSC CHSL 2025 Tier-I Admit Card",
    desc: "स्टाफ सिलेक्शन कमीशन CHSL 2025 Tier-I का एडमिट कार्ड जारी",
    date: "2025-08-12",
    tag: "admit",
    link: "#"
  },
  {
    id: 2,
    title: "UPSSSC Junior Assistant 2024 Final Result",
    desc: "UPSSSC जूनियर असिस्टेंट 2024 का फाइनल रिज़ल्ट घोषित",
    date: "2025-08-10",
    tag: "result",
    link: "#"
  },
  {
    id: 3,
    title: "RRB NTPC 2025 Notification – 35,000+ Vacancies",
    desc: "रेलवे भर्ती बोर्ड NTPC 2025 भर्ती के लिए संक्षिप्त नोटिफिकेशन",
    date: "2025-08-09",
    tag: "job",
    link: "#"
  },
  {
    id: 4,
    title: "IBPS PO XIII Syllabus & Exam Pattern",
    desc: "IBPS Probationary Officer 2025 परीक्षा सिलेबस और पैटर्न",
    date: "2025-08-05",
    tag: "syllabus",
    link: "#"
  },
  {
    id: 5,
    title: "SSC CGL 2025 Answer Key (Tentative)",
    desc: "SSC CGL 2025 टेंटेटिव आंसर-की जारी",
    date: "2025-08-03",
    tag: "answer",
    link: "#"
  },
  {
    id: 6,
    title: "Rajasthan Police Constable 2025 Apply Online",
    desc: "राजस्थान पुलिस कांस्टेबल 2025 के लिए ऑनलाइन आवेदन शुरू",
    date: "2025-08-02",
    tag: "state",
    link: "#"
  }
];

// --- State ---
let filter = "all";
let page = 1;
const PAGE_SIZE = 5;

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

// --- Render list ---
function render() {
  const list = $("#list");
  const q = $("#search").value.trim().toLowerCase();

  const filtered = data
    .filter(d => filter === "all" ? true : d.tag === filter)
    .filter(d => !q ? true : (d.title + " " + d.desc).toLowerCase().includes(q))
    .sort((a,b) => new Date(b.date) - new Date(a.date));

  const start = 0;
  const end = PAGE_SIZE * page;
  const slice = filtered.slice(start, end);

  list.innerHTML = slice.map(item => `
    <article class="item">
      <div class="meta">
        <span class="badge">${badgeLabel(item.tag)}</span>
        <time datetime="${item.date}">${formatDate(item.date)}</time>
      </div>
      <a class="title" href="${item.link}" target="_blank" rel="noopener">${escapeHtml(item.title)}</a>
      <div class="desc">${escapeHtml(item.desc)}</div>
      <div class="cta">
        ${ctaButtons(item.tag, item.link)}
        <a class="btn" href="${item.link}" target="_blank" rel="noopener">Official Link</a>
      </div>
    </article>
  `).join("");

  // marquee
  const marquee = $("#marquee");
  if (filtered.length) {
    marquee.innerHTML = `<span>${filtered.slice(0,8).map(i => i.title).join("  •  ")}</span>`;
  } else {
    marquee.innerHTML = "<span>No records found</span>";
  }

  // load more visibility
  $("#loadMore").style.display = filtered.length > end ? "block" : "none";
}

function badgeLabel(tag){
  return {
    job: "Job",
    result: "Result",
    admit: "Admit Card",
    syllabus: "Syllabus",
    answer: "Answer Key",
    state: "State"
  }[tag] || "Update";
}

function ctaButtons(tag, link){
  switch(tag){
    case "job": return `<a class="btn primary" href="${link}" target="_blank" rel="noopener">Apply Online</a>`;
    case "result": return `<a class="btn primary" href="${link}" target="_blank" rel="noopener">Check Result</a>`;
    case "admit": return `<a class="btn primary" href="${link}" target="_blank" rel="noopener">Download Admit Card</a>`;
    case "syllabus": return `<a class="btn primary" href="${link}" target="_blank" rel="noopener">View Syllabus</a>`;
    case "answer": return `<a class="btn primary" href="${link}" target="_blank" rel="noopener">Download Answer Key</a>`;
    default: return `<a class="btn primary" href="${link}" target="_blank" rel="noopener">Open</a>`;
  }
}

function formatDate(iso){
  const d = new Date(iso);
  return d.toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric' });
}

function escapeHtml(s){
  return s.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]));
}

// --- Handlers ---
$("#search").addEventListener("input", () => { page = 1; render(); });

$$(".chip").forEach(chip => {
  chip.addEventListener("click", (e) => {
    e.preventDefault();
    $$(".chip").forEach(c => c.classList.remove("active"));
    chip.classList.add("active");
    filter = chip.dataset.filter || "all";
    page = 1;
    render();
  });
});

$("#loadMore").addEventListener("click", () => { page++; render(); });

// --- Dark mode ---
const darkBtn = $("#darkToggle");
darkBtn.addEventListener("click", () => {
  const dark = document.documentElement.classList.toggle("dark");
  localStorage.setItem("theme", dark ? "dark" : "light");
});
(function initTheme(){
  const saved = localStorage.getItem("theme");
  if (saved === "dark" || (!saved && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.classList.add("dark");
  }
})();

// --- Subscribe (demo only) ---
function subscribe(e){
  e.preventDefault();
  const name = $("#name").value.trim();
  const email = $("#email").value.trim();
  if(!name || !email) return false;
  alert(`Thanks, ${name}! We will send updates to ${email}.`);
  e.target.reset();
  return false;
}

// --- Footer year ---
document.getElementById("year").textContent = new Date().getFullYear();

// initial render
render();
