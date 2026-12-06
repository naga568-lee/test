/* =========================================================
   APEX MOTO — interactions
   ========================================================= */

const MODELS = [
  {
    name: "RX-900",
    category: "sport",
    tag: "SPORT",
    type: "公升級四缸仿賽",
    series: "R-SERIES / MY26",
    specs: [
      ["214", "hp"],
      ["186", "kg"],
      ["999", "cc"]
    ],
    price: "1,098,000",
    book: "RX-900",
    image:
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1200&q=85"
  },
  {
    name: "RD-700",
    category: "roadster",
    tag: "NEO-RETRO",
    type: "復古雙缸街車",
    series: "RD-SERIES / MY26",
    specs: [
      ["74", "hp"],
      ["189", "kg"],
      ["689", "cc"]
    ],
    price: "438,000",
    book: "RD-700",
    image:
      "https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?auto=format&fit=crop&w=1200&q=85"
  },
  {
    name: "SCR-800",
    category: "scrambler",
    tag: "SCRAMBLER",
    type: "越野探險車",
    series: "SCR-SERIES / MY26",
    specs: [
      ["95", "hp"],
      ["204", "kg"],
      ["790", "cc"]
    ],
    price: "528,000",
    book: "SCR-800",
    image:
      "https://images.unsplash.com/photo-1508357941501-0924cf312bbd?auto=format&fit=crop&w=1200&q=85"
  },
  {
    name: "EVO 300",
    category: "scooter",
    tag: "URBAN",
    type: "旗艦運動速克達",
    series: "EVO-SERIES / MY26",
    specs: [
      ["28", "hp"],
      ["158", "kg"],
      ["278", "cc"]
    ],
    price: "218,000",
    book: "EVO 300",
    image:
      "https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?auto=format&fit=crop&w=1200&q=85"
  }
];

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------------------------------------------------------
   Models
   --------------------------------------------------------- */
const modelGrid = document.getElementById("modelGrid");
const modelCount = document.getElementById("modelCount");
const modelFilters = document.getElementById("modelFilters");
let activeFilter = "all";

function modelCard(model, index) {
  const fallback = `https://placehold.co/1000x700/141412/ff4b12?text=${encodeURIComponent(model.name)}`;
  const specs = model.specs
    .map(([value, unit]) => `<span><strong>${value}</strong>${unit}</span>`)
    .join("");

  return `
    <article class="model-card" style="--delay:${index * 70}ms">
      <div class="model-media">
        <img
          src="${model.image}"
          alt="${model.name} ${model.type}車款展示"
          loading="lazy"
          onerror="this.onerror=null;this.src='${fallback}';"
        />
        <span class="model-tag">${model.tag}</span>
        <span class="model-year">MY26</span>
        <span class="model-id" aria-hidden="true">0${index + 1}</span>
      </div>
      <div class="model-body">
        <div class="model-heading">
          <div>
            <h3>${model.name}</h3>
            <p>${model.type}</p>
          </div>
          <span class="model-series">${model.series}</span>
        </div>
        <div class="model-specs">${specs}</div>
        <div class="model-foot">
          <div class="model-price">
            <span>建議售價</span>
            <strong>NT$ ${model.price}</strong>
          </div>
          <a class="model-link" href="#booking" data-book="${model.book}">
            預約試乘 <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </article>
  `;
}

function renderModels(filter = "all") {
  const models = filter === "all" ? MODELS : MODELS.filter((model) => model.category === filter);
  modelGrid.innerHTML = models.map(modelCard).join("");
  modelCount.textContent = String(models.length).padStart(2, "0");
}

if (modelFilters) {
  modelFilters.addEventListener("click", (event) => {
    const button = event.target.closest(".filter");
    if (!button || button.dataset.filter === activeFilter) return;

    activeFilter = button.dataset.filter;
    modelFilters.querySelectorAll(".filter").forEach((item) => {
      const isActive = item === button;
      item.classList.toggle("active", isActive);
      item.setAttribute("aria-selected", String(isActive));
    });
    renderModels(activeFilter);
  });
}

if (modelGrid) {
  modelGrid.addEventListener("click", (event) => {
    const link = event.target.closest("[data-book]");
    if (!link) return;
    const select = document.getElementById("bookingModel");
    if (!select) return;
    select.value = link.dataset.book;
    select.classList.add("select-highlight");
    window.setTimeout(() => select.classList.remove("select-highlight"), 1800);
  });
}

renderModels("all");

/* ---------------------------------------------------------
   Header, progress bar & back to top
   --------------------------------------------------------- */
const header = document.getElementById("siteHeader");
const progress = document.querySelector(".scroll-progress");
const toTop = document.getElementById("toTop");

function onScroll() {
  const scrollTop = window.scrollY;
  header.classList.toggle("scrolled", scrollTop > 24 || header.classList.contains("menu-active"));

  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = max > 0 ? `${Math.min((scrollTop / max) * 100, 100)}%` : "0%";

  toTop.classList.toggle("visible", scrollTop > 720);
}

window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", onScroll);
onScroll();

/* ---------------------------------------------------------
   Mobile menu
   --------------------------------------------------------- */
const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");
const mobileLinks = mobileMenu.querySelectorAll("a");

mobileMenu.inert = true;

function setMenu(open, restoreFocus = false) {
  mobileMenu.classList.toggle("open", open);
  menuToggle.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "關閉選單" : "開啟選單");
  mobileMenu.inert = !open;
  document.body.classList.toggle("menu-open", open);
  header.classList.toggle("menu-active", open);

  if (open) {
    window.setTimeout(() => {
      mobileMenu.querySelector("nav a")?.focus({ preventScroll: true });
    }, 80);
  } else if (restoreFocus) {
    menuToggle.focus({ preventScroll: true });
  }
  onScroll();
}

menuToggle.addEventListener("click", () => {
  setMenu(!mobileMenu.classList.contains("open"), true);
});

mobileLinks.forEach((link) => link.addEventListener("click", () => setMenu(false)));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && mobileMenu.classList.contains("open")) {
    setMenu(false, true);
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 980 && mobileMenu.classList.contains("open")) {
    setMenu(false);
  }
});

/* ---------------------------------------------------------
   Active nav link
   --------------------------------------------------------- */
const navLinks = document.querySelectorAll(".nav a");
const sectionIds = ["models", "spotlight", "gear", "booking", "store"];

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  },
  { rootMargin: "-42% 0px -52% 0px", threshold: 0 }
);

sectionIds.forEach((id) => {
  const section = document.getElementById(id);
  if (section) navObserver.observe(section);
});

/* ---------------------------------------------------------
   Reveal on scroll
   --------------------------------------------------------- */
const revealItems = document.querySelectorAll("[data-reveal]");

if (reducedMotion) {
  revealItems.forEach((item) => item.classList.add("is-visible"));
} else {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.14, rootMargin: "0px 0px -6% 0px" }
  );

  revealItems.forEach((item) => revealObserver.observe(item));
}

/* ---------------------------------------------------------
   Spec bars
   --------------------------------------------------------- */
const specList = document.querySelector(".spec-list");
if (specList) {
  if (reducedMotion) {
    specList.classList.add("is-visible");
  } else {
    const specObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          specList.classList.add("is-visible");
          specObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.35 }
    );
    specObserver.observe(specList);
  }
}

/* ---------------------------------------------------------
   Animated counters
   --------------------------------------------------------- */
function animateCounter(el) {
  const target = Number.parseFloat(el.dataset.count);
  const decimals = (el.dataset.count.split(".")[1] || "").length;

  if (reducedMotion) {
    el.textContent = target.toFixed(decimals);
    return;
  }

  const duration = 1500;
  let startTime = null;

  function frame(now) {
    if (startTime === null) startTime = now;
    const progressValue = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progressValue, 3);
    el.textContent = (target * eased).toFixed(decimals);

    if (progressValue < 1) {
      window.requestAnimationFrame(frame);
    } else {
      el.textContent = target.toFixed(decimals);
    }
  }

  window.requestAnimationFrame(frame);
}

const counters = document.querySelectorAll("[data-count]");
const statsGrid = document.querySelector(".stats-grid");

if (statsGrid && counters.length) {
  const statsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        counters.forEach(animateCounter);
        statsObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.4 }
  );
  statsObserver.observe(statsGrid);
}

/* ---------------------------------------------------------
   Booking form
   --------------------------------------------------------- */
const bookingForm = document.getElementById("bookingForm");
const bookingSuccess = document.getElementById("bookingSuccess");
const bookingSummary = document.getElementById("bookingSummary");
const bookingReset = document.getElementById("bookingReset");
const bookingDate = document.getElementById("bookingDate");

const escapeHTML = (value) =>
  String(value).replace(/[&<>"']/g, (character) => {
    const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
    return map[character];
  });

function setDefaultDate() {
  if (!bookingDate) return;
  const now = new Date();
  const localToday = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  const tomorrow = new Date(localToday.getTime() + 86400000);
  const toISO = (date) => date.toISOString().slice(0, 10);

  bookingDate.min = toISO(localToday);
  bookingDate.value = toISO(tomorrow);
}

setDefaultDate();

if (bookingForm) {
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!bookingForm.checkValidity()) {
      bookingForm.reportValidity();
      return;
    }

    const data = new FormData(bookingForm);
    const selectedDate = new Date(`${data.get("date")}T00:00:00`);
    const dateText = selectedDate.toLocaleDateString("zh-TW", {
      month: "long",
      day: "numeric",
      weekday: "short"
    });

    bookingSummary.innerHTML = `
      <strong>${escapeHTML(data.get("name"))}</strong>，已收到你的
      <strong>${escapeHTML(data.get("model"))}</strong> 試乘預約。<br />
      ${escapeHTML(dateText)} ${escapeHTML(data.get("time"))} ·
      ${escapeHTML(data.get("license"))}駕照
    `;

    bookingForm.hidden = true;
    bookingSuccess.hidden = false;
    bookingSuccess.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "center" });
  });
}

if (bookingReset) {
  bookingReset.addEventListener("click", () => {
    bookingSuccess.hidden = true;
    bookingForm.hidden = false;
    bookingForm.reset();
    setDefaultDate();
    bookingForm.querySelector('input[name="name"]')?.focus();
  });
}

/* ---------------------------------------------------------
   Download RX-900 spec sheet
   --------------------------------------------------------- */
const downloadSpec = document.getElementById("downloadSpec");

if (downloadSpec) {
  downloadSpec.addEventListener("click", () => {
    const spec = [
      "APEX MOTO — RX-900 規格表",
      "==================================",
      "車型：RX-900 公升級四缸仿賽",
      "年式：2026 (MY26)",
      "",
      "引擎形式：水冷直列四缸 DOHC 16V",
      "排氣量：998 c.c.",
      "最大馬力：214 hp @ 13,200 rpm",
      "最大扭力：118 Nm @ 9,500 rpm",
      "變速系統：6 速濕式離合器 / 快排",
      "車架：鋁合金雙翼樑車架",
      "前懸吊：43mm 全可調倒立式前叉",
      "後懸吊：多連桿全可調單槍避震",
      "前煞車：雙 320mm 碟盤 / 輻射對四卡鉗",
      "後煞車：220mm 碟盤 / 單活塞卡鉗",
      "乾燥重量：186 kg",
      "油箱容量：16.5 L",
      "0–100 km/h：2.9 sec",
      "極速：299 km/h",
      "",
      "建議售價：NT$ 1,098,000",
      "展示中心：台北市內湖區堤頂大道二段 88 號",
      "聯絡電話：02 8792 0808",
      "",
      "＊規格以原廠公告為準，實際配備依到港車型略有差異。"
    ].join("\r\n");

    const blob = new Blob([spec], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "APEX-RX900-Spec.txt";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);

    const original = downloadSpec.innerHTML;
    downloadSpec.innerHTML = '已下載規格表 <span aria-hidden="true">✓</span>';
    window.setTimeout(() => {
      downloadSpec.innerHTML = original;
    }, 2400);
  });
}
