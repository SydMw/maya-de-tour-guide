{
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const wa = text => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

document.body.classList.toggle("draft", SITE.draft);
$("#year").textContent = new Date().getFullYear();

const nav = $("#nav"), menu = $("#menu");
const setMenu = open => { nav.classList.toggle("open", open); menu.setAttribute("aria-expanded", open); };
menu.onclick = () => setMenu(!nav.classList.contains("open"));
nav.onclick = e => { if (e.target.closest("a")) setMenu(false); };

const tabs = $("#tabs"), select = $("#f-trip");
tabs.innerHTML = TRIPS.map((t, i) => `<button type="button" data-i="${i}">${esc(t.name)}</button>`).join("");
select.innerHTML = [...TRIPS.map(t => t.name), "Not sure yet"].map(n => `<option>${esc(n)}</option>`).join("");
function showTrip(i) {
  const t = TRIPS[i], unit = /^\d/.test(t.name);
  tabs.querySelectorAll("button").forEach((b, n) => b.setAttribute("aria-pressed", n === i));
  $("#trip").innerHTML = `<div class="triphead"><div><h3>${esc(t.title)}</h3><p>${esc(t.text)}</p></div>
    <div><p class="price">${t.price ? "From " + esc(t.price) : "Ask Maya for a price"}</p><a class="btn" href="#plan" id="pick">Ask about this trip</a></div></div>
    <ol class="days">${t.days.map(([h, p], n) => `<li>${unit ? `<span>Day ${n + 1}</span>` : ""}<h4>${esc(h)}</h4><p>${esc(p)}</p></li>`).join("")}</ol>`;
  $("#pick").onclick = () => { select.value = t.name; };
}
tabs.onclick = e => { const b = e.target.closest("button"); if (b) showTrip(+b.dataset.i); };
showTrip(0);

$("#portrait").innerHTML = SITE.portrait
  ? `<img src="${esc(SITE.portrait)}" alt="Maya, your safari guide">`
  : `<div class="slot"><p>A photo of Maya out guiding goes here</p></div>`;

if (SITE.video || SITE.gallery.length) {
  $("#gallery").hidden = false;
  $("#media").innerHTML = (SITE.video ? `<video controls playsinline preload="metadata" src="${esc(SITE.video)}"></video>` : "")
    + SITE.gallery.map(g => `<img loading="lazy" src="${esc(g.src)}" alt="${esc(g.alt)}">`).join("");
}

if (STORIES.length) {
  $("#storylist").innerHTML = STORIES.map(s => `<blockquote><p>${esc(s.text)}</p><footer>${esc(s.name)}${s.from ? ", " + esc(s.from) : ""}</footer></blockquote>`).join("");
} else if (SITE.draft) {
  $("#storylist").innerHTML = `<p class="lead">Two or three real stories from Maya’s guests go here, in their own words. This section stays off the live site until there is one.</p>`;
} else {
  $("#stories").hidden = true;
  nav.querySelector('[href="#stories"]').hidden = true;
}

$("#faq").innerHTML = FAQ.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("");

const links = [];
if (SITE.whatsapp) links.push(`<a href="${wa("Hello Maya, I would like to ask about a safari.")}">WhatsApp</a>`);
if (SITE.phone) links.push(`<a href="tel:${esc(SITE.phone.replace(/\s/g, ""))}">${esc(SITE.phone)}</a>`);
if (SITE.email) links.push(`<a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a>`);
$("#contacts").innerHTML = links.join(" ");
$("#direct").innerHTML = links.length ? "Or reach him directly: " + links.join(" ") : "";

const pad = n => String(n).padStart(2, "0"), now = new Date();
$("#f-date").min = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
$("#form").onsubmit = e => {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(e.target));
  const date = f.date && new Date(f.date + "T00:00").toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const msg = [`Hello Maya, my name is ${f.name.trim()}.`, `Trip: ${f.trip}`, date && `Start date: ${date}`,
    `People: ${f.people}`, f.pick.trim() && `Pick-up: ${f.pick.trim()}`, f.note.trim() && `What we hope for: ${f.note.trim()}`].filter(Boolean).join("\n");
  window.open(wa(msg), "_blank", "noopener");
};
}
