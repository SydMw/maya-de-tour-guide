{
// Shared by every page. Each block runs only where its element exists.
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const put = (s, html) => $$(s).forEach(el => { el.innerHTML = html; });
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const wa = text => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
const price = t => t.price ? "From " + esc(t.price) : "Ask Maya for a price";

document.body.classList.toggle("draft", SITE.draft);
$("#year").textContent = new Date().getFullYear();
const nav = $("#nav"), menu = $("#menu"), drops = $$(".drop > button");
menu.onclick = () => menu.setAttribute("aria-expanded", nav.classList.toggle("open"));
const openDrop = b => drops.forEach(o => o.setAttribute("aria-expanded", o === b && o.getAttribute("aria-expanded") !== "true"));
drops.forEach(b => { b.onclick = () => openDrop(b); });
document.addEventListener("click", e => { if (!e.target.closest(".drop")) openDrop(null); });
document.addEventListener("keydown", e => { if (e.key === "Escape") openDrop(null); });

const up = $("#up");
addEventListener("scroll", () => { up.hidden = scrollY < 700; }, { passive: true });

// A clip loads only when it will play: never with reduced motion or a phone's data saver on.
const clipsAllowed = !matchMedia("(prefers-reduced-motion: reduce)").matches && !navigator.connection?.saveData;
const runClip = (video, on) => {
  if (!video) return;
  if (!on) return video.pause();
  if (!video.src && clipsAllowed) video.src = innerWidth < 700 ? video.dataset.small : video.dataset.src;
  if (video.src) video.play().catch(() => {});
};

// Every moving picture can be paused.
const banner = $(".pagehead");
if (banner) {
  banner.insertAdjacentHTML("beforeend", '<button type="button" class="pause">Pause</button>');
  const b = $(".pagehead .pause");
  const clip = $(".pagehead video");
  b.onclick = () => { const still = banner.classList.toggle("still"); b.textContent = still ? "Play" : "Pause"; runClip(clip, !still); };
  runClip(clip, true);
}

const slides = $$(".slide");
if (slides.length) {
  let at = 0, timer = null, playing = false;
  const pause = $(".pause"), video = $(".slide video");
  const film = () => runClip(video, playing && !video?.closest(".slide").hidden);
  const wait = () => { clearTimeout(timer); if (playing) timer = setTimeout(() => show(at + 1), slides[at].contains(video) ? 14000 : 6000); };
  const show = n => { at = (n + slides.length) % slides.length; slides.forEach((s, i) => { s.hidden = i !== at; }); film(); wait(); };
  const play = on => { playing = on; pause.textContent = on ? "Pause" : "Play"; $(".slides").classList.toggle("still", !on); film(); wait(); };
  $(".prev").onclick = () => { show(at - 1); };
  $(".next").onclick = () => { show(at + 1); };
  pause.onclick = () => play(!playing);
  play(!matchMedia("(prefers-reduced-motion: reduce)").matches);
}

const links = [];
if (SITE.whatsapp) links.push(`<a href="${wa("Hello Maya, I would like to ask about a safari.")}">WhatsApp</a>`);
if (SITE.phone) links.push(`<a href="tel:${esc(SITE.phone.replace(/\s/g, ""))}">${esc(SITE.phone)}</a>`);
if (SITE.email) links.push(`<a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a>`);
put(".contacts", links.join(" "));

// Pages with nothing real to show leave the menu once the draft is switched off.
const media = SITE.video || SITE.gallery.length;
const hide = page => $$(`nav a[href="${page}"], .footnav a[href="${page}"]`).forEach(a => { a.hidden = true; });
if (!SITE.draft && !media) hide("photos.html");
if (!SITE.draft && !STORIES.length) hide("stories.html");

const cards = (attr, list, label) => $$(`[data-${attr}]`).forEach(el => {
  const only = el.dataset.only && el.dataset.only.split(" ");
  el.classList.add("cards");
  el.innerHTML = list.filter(t => only ? only.includes(t.page) : t.page !== el.dataset.except).map(t => `<a href="${t.page}.html"><img loading="lazy" src="${esc(t.image)}" alt="">
    <div><h3>${esc(t.title || t.name)}</h3><p>${esc(t.text)}</p><span class="btn">${label}</span></div></a>`).join("");
});
cards("trips", TRIPS, "See details");
cards("parks", PARKS, "See this place");

const box = $("[data-trip]");
if (box) {
  const t = TRIPS.find(t => t.page === box.dataset.trip), numbered = /^\d/.test(t.name);
  box.innerHTML = `<div class="triphead"><h2>${numbered ? "Day by day" : "How it goes"}</h2>
    <div><p class="price">${price(t)}</p><a class="btn" href="plan.html?trip=${t.page}">Ask about this trip</a></div></div>
    <ol class="days">${t.days.map(([h, p], n) => `<li>${numbered ? `<span>Day ${n + 1}</span>` : ""}<h3>${esc(h)}</h3><p>${esc(p)}</p></li>`).join("")}</ol>`;
}

$$("[data-places]").forEach(el => {
  el.innerHTML = PLACES.filter(p => p[2] === el.dataset.places).map(([h, p]) => `<article><h3>${esc(h)}</h3><p>${esc(p)}</p></article>`).join("");
});
put("#portrait", SITE.portrait ? `<img src="${esc(SITE.portrait)}" alt="Maya, your safari guide">`
  : `<div class="slot"><p>A photo of Maya out guiding goes here</p></div>`);
put("#media", media ? (SITE.video ? `<video controls playsinline preload="metadata" src="${esc(SITE.video)}"></video>` : "")
    + SITE.gallery.map(g => `<img loading="lazy" src="${esc(g.src)}" alt="${esc(g.alt)}">`).join("")
  : SITE.draft ? ["A short video from a drive", "Elephants", "Big cats", "The camps", "The vehicle", "Guests with Maya"].map(s => `<div class="slot"><p>${s}</p></div>`).join("")
  : "<p>Photos are on the way.</p>");
put("#storylist", STORIES.length ? STORIES.map(s => `<blockquote><p>${esc(s.text)}</p><footer>${esc(s.name)}${s.from ? ", " + esc(s.from) : ""}</footer></blockquote>`).join("")
  : SITE.draft ? `<p class="lead">Two or three real stories from Maya’s guests go here, in their own words. This page stays out of the menu on the finished site until there is one.</p>`
  : "<p>Guest stories are on the way.</p>");
put("#faq", FAQ.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join(""));

const form = $("#form");
if (form) {
  const select = $("#f-trip"), asked = TRIPS.find(t => t.page === new URLSearchParams(location.search).get("trip"));
  select.innerHTML = [...TRIPS.map(t => t.name), "Not sure yet"].map(n => `<option>${esc(n)}</option>`).join("");
  select.value = asked ? asked.name : "Not sure yet";
  const place = new URLSearchParams(location.search).get("place");
  if (place) $("#f-note").value = "We would like to visit " + place + ".";
  const showTrain = () => {
    const sgr = select.value === "SGR transfers", pick = $("#f-pick");
    $("#trainrow").hidden = !sgr;
    if (sgr && !pick.value) pick.value = "Voi SGR station";
    if (!sgr && pick.value === "Voi SGR station") pick.value = "";
  };
  select.onchange = showTrain;
  showTrain();
  const pad = n => String(n).padStart(2, "0"), now = new Date();
  $("#f-date").min = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  form.onsubmit = e => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(form));
    const date = f.date && new Date(f.date + "T00:00").toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
    const msg = [`Hello Maya, my name is ${f.name.trim()}.`, `Trip: ${f.trip}`, date && `Start date: ${date}`,
      `People: ${f.people}`, f.trip === "SGR transfers" && f.train.trim() && `Train: ${f.train.trim()}`, f.pick.trim() && `Pick-up: ${f.pick.trim()}`, f.note.trim() && `What we hope for: ${f.note.trim()}`].filter(Boolean).join("\n");
    window.open(wa(msg), "_blank", "noopener");
  };
}
}
