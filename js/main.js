/* ===== EDIT THESE LISTS TO UPDATE THE SITE ===== */
// Put the sensei's name, then their title in position. photo is optional.
const sensei = [
  { name: "Caranto, Mlibert D.", position: "Sensei, Chief Instructor", photo: "" },
  { name: "Garcia, Mar M.", position: "Sensei, Head Instructor", photo: "" }
];
// Update the officers each term. photo is optional, e.g. "images/maria.png"
const officers = [
  { name: "Iglesias, Angela S.", position: "President", photo: "" },
  { name: "Manzon, Andrelyn May R.", position: "Internal Vice President", photo: "" },
  { name: "Cernardo, Mariel", position: "External Vice President", photo: "" },
  { name: "Erguiza, Nino Eliezer", position: "Logistics", photo: "" }
];

// Date format is YYYY-MM-DD. Past events move to the bottom automatically.
const events = [
  { title: "Event title", date: "2027-01-20", description: "One short line about the event." },
  { title: "Another event", date: "2027-02-10", description: "One short line about the event." },
  { title: "Past event", date: "2026-11-15", description: "One short line about the event." }
];

// Paste your attendance system sign-in page link here
const attendanceUrl = "https://oninerguiza.github.io/qr-attendance/index.html";

/* ===== CODE BELOW: you don't need to change it ===== */
const fmt = d => new Date(d + "T00:00:00").toLocaleDateString("en-PH",
  { year: "numeric", month: "long", day: "numeric" });
const el = (tag, cls, text) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text) e.textContent = text;
  return e;
};

// Officers and sensei use the same card
function showPeople(list, containerId) {
  const box = document.getElementById(containerId);
  list.forEach(o => {
    const card = el("div", "card");
    if (o.photo) {
      const img = el("img", "avatar");
      img.src = o.photo; img.alt = o.name;
      card.appendChild(img);
    } else {
      card.appendChild(el("div", "avatar", o.name.split(" ").map(w => w[0]).slice(0, 2).join("")));
    }
    card.appendChild(el("h3", "", o.name));
    card.appendChild(el("p", "role", o.position));
    box.appendChild(card);
  });
}
showPeople(sensei, "senseiList");
showPeople(officers, "officerList");

// Events (upcoming first, soonest first; then past)
const today = new Date().toISOString().slice(0, 10);
const upcoming = events.filter(e => e.date >= today).sort((a, b) => a.date.localeCompare(b.date));
const past = events.filter(e => e.date < today).sort((a, b) => b.date.localeCompare(a.date));
const eventList = document.getElementById("eventList");
[...upcoming, ...past].forEach(e => {
  const card = el("div", "card event-card");
  card.appendChild(el("p", "date", fmt(e.date)));
  card.appendChild(el("h3", "", e.title));
  card.appendChild(el("p", "", e.description));
  eventList.appendChild(card);
});

// Next event box in the hero
const next = document.getElementById("nextEvent");
if (upcoming.length) {
  next.appendChild(el("p", "date", fmt(upcoming[0].date)));
  next.appendChild(el("p", "ev-title", upcoming[0].title));
  next.appendChild(el("p", "", upcoming[0].description));
} else {
  next.appendChild(el("p", "", "No upcoming events yet. Check back soon."));
}

// Phone menu
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open");
  menuBtn.setAttribute("aria-expanded", "false");
}));

// Attendance link and footer year
document.getElementById("attendanceLink").href = attendanceUrl;
document.getElementById("year").textContent = new Date().getFullYear();