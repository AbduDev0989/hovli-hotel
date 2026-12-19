// ===== Hovli hotel — interactions =====

// Hide any photo that fails to load so the layout stays clean
document.querySelectorAll("img").forEach(img => img.addEventListener("error", () => img.classList.add("broken")));

const rooms = [
  {
    id: "courtyard",
    img: "https://images.unsplash.com/photo-1790419683322-b08a7050c424?auto=format&fit=crop&w=900&q=80",
    alt: "Courtyard room with a stone wall, round mirror and white bed",
    tab: "Courtyard",
    floor: "Ground floor, 4 rooms",
    name: "Courtyard room",
    desc: "Carved wooden doors open straight onto the courtyard and the mulberry tree. Cool in summer thanks to walls almost a metre thick.",
    facts: ["22 m²", "Queen bed", "Rain shower", "Up to 2 guests"],
    price: 85,
    maxGuests: 2,
    colors: { bg: "#2E9C98", line: "#E8FFFD", glow: "#F3D27A" },
  },
  {
    id: "balcony",
    img: "https://images.unsplash.com/photo-1662385930165-49ebaa03b152?auto=format&fit=crop&w=900&q=80",
    alt: "Balcony room with a large bed",
    tab: "Balcony",
    floor: "First floor, 6 rooms",
    name: "Balcony room",
    desc: "A painted ceiling from 1891, restored by craftsmen from Gijduvon, and a wooden balcony over the courtyard for morning tea.",
    facts: ["28 m²", "King or two singles", "Bathtub", "Up to 3 guests"],
    price: 120,
    maxGuests: 3,
    colors: { bg: "#1C3F7A", line: "#BFD4FF", glow: "#E0A42E" },
  },
  {
    id: "suite",
    img: "https://images.unsplash.com/photo-1790774885419-20dfe3a7a01c?auto=format&fit=crop&w=900&q=80",
    alt: "Merchant's suite bedroom with a desk and gold wall art",
    tab: "Merchant suite",
    floor: "Top floor, 2 suites",
    name: "Merchant's suite",
    desc: "The owner's old rooms: a living room with a fireplace, a separate bedroom and private stairs to the rooftop terrace.",
    facts: ["46 m²", "King bed + sofa bed", "Private terrace", "Up to 4 guests"],
    price: 190,
    maxGuests: 4,
    colors: { bg: "#13213A", line: "#E0A42E", glow: "#C8503A" },
  },
];

let activeRoom = rooms[1];

// ---------- Dates ----------
const checkin = document.getElementById("checkin");
const checkout = document.getElementById("checkout");
const guests = document.getElementById("guests");
const bookingMsg = document.getElementById("bookingMsg");

const toISO = d => d.toISOString().slice(0, 10);
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const today = new Date();
checkin.min = toISO(today);
checkin.value = toISO(addDays(today, 7));
checkout.value = toISO(addDays(today, 10));
checkout.min = toISO(addDays(today, 8));

checkin.addEventListener("change", () => {
  const next = addDays(new Date(checkin.value), 1);
  checkout.min = toISO(next);
  if (new Date(checkout.value) <= new Date(checkin.value)) checkout.value = toISO(next);
  updateTotal();
});
checkout.addEventListener("change", updateTotal);
guests.addEventListener("change", updateTotal);

function nights() {
  const a = new Date(checkin.value), b = new Date(checkout.value);
  return Math.round((b - a) / 86400000);
}
const fmtDate = v => new Date(v).toLocaleDateString("en-GB", { day: "numeric", month: "short" });

// ---------- Booking bar ----------
document.getElementById("bookingForm").addEventListener("submit", e => {
  e.preventDefault();
  const n = nights();
  bookingMsg.classList.remove("error");
  if (!checkin.value || !checkout.value || n < 1) {
    bookingMsg.textContent = "Check-out must be at least one night after check-in.";
    bookingMsg.classList.add("error");
    return;
  }
  const fitting = rooms.filter(r => r.maxGuests >= Number(guests.value));
  bookingMsg.textContent = `${fitting.length} room types free for ${n} ${n === 1 ? "night" : "nights"}, ${fmtDate(checkin.value)} – ${fmtDate(checkout.value)}.`;
  if (activeRoom.maxGuests < Number(guests.value)) selectRoom(fitting[0]);
  updateTotal();
  document.getElementById("rooms").scrollIntoView({ behavior: "smooth" });
});

// ---------- Room tabs with View Transitions ----------
const tabs = document.querySelector(".room-tabs");
rooms.forEach(r => {
  const b = document.createElement("button");
  b.className = "room-tab";
  b.role = "tab";
  b.textContent = r.tab;
  b.dataset.id = r.id;
  b.addEventListener("click", () => selectRoom(r));
  tabs.append(b);
});

function renderRoom(r) {
  activeRoom = r;
  document.getElementById("roomFloor").textContent = r.floor;
  document.getElementById("roomName").textContent = r.name;
  document.getElementById("roomDesc").textContent = r.desc;
  document.getElementById("roomFacts").innerHTML = r.facts.map(f => `<li>${f}</li>`).join("");
  document.getElementById("roomPrice").textContent = `$${r.price}`;
  const img = document.getElementById("roomImg");
  img.classList.remove("broken");
  img.src = r.img;
  img.alt = r.alt;
  const art = document.querySelector(".room-arch");
  art.style.setProperty("--room-bg", r.colors.bg);
  art.style.setProperty("--room-line", r.colors.line);
  art.style.setProperty("--room-glow", r.colors.glow);
  tabs.querySelectorAll(".room-tab").forEach(t => t.setAttribute("aria-selected", t.dataset.id === r.id));
  updateTotal();
}

function selectRoom(r) {
  if (r === activeRoom && document.getElementById("roomName").textContent) return;
  // View Transitions API: smooth morph between the old and new room
  if (document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.startViewTransition(() => renderRoom(r));
  } else {
    renderRoom(r);
  }
}

function updateTotal() {
  const n = nights();
  const total = document.getElementById("roomTotal");
  const tooMany = Number(guests.value) > activeRoom.maxGuests;
  if (tooMany) {
    total.textContent = `Fits up to ${activeRoom.maxGuests} guests. Choose a larger room for ${guests.value}.`;
  } else if (n > 0) {
    total.textContent = `${n} ${n === 1 ? "night" : "nights"} · $${activeRoom.price * n} total`;
  } else {
    total.textContent = "";
  }
}

renderRoom(activeRoom);

// ---------- Reservation dialog ----------
const modal = document.getElementById("modal");
const modalForm = document.getElementById("modalForm");
const modalDone = document.getElementById("modalDone");

document.getElementById("reserveBtn").addEventListener("click", () => {
  const n = nights();
  if (n < 1) {
    document.getElementById("book").scrollIntoView({ behavior: "smooth" });
    bookingMsg.textContent = "Pick your dates first.";
    bookingMsg.classList.add("error");
    return;
  }
  if (Number(guests.value) > activeRoom.maxGuests) {
    updateTotal();
    return;
  }
  document.getElementById("mTitle").textContent = activeRoom.name;
  document.getElementById("mDates").textContent = `${fmtDate(checkin.value)} – ${fmtDate(checkout.value)} · ${guests.value} ${guests.value === "1" ? "guest" : "guests"}`;
  document.getElementById("mCalc").textContent = `$${activeRoom.price} × ${n} ${n === 1 ? "night" : "nights"}`;
  document.getElementById("mTotal").textContent = `$${activeRoom.price * n}`;
  modalForm.hidden = false;
  modalDone.hidden = true;
  modal.showModal();
});

document.getElementById("mConfirm").addEventListener("click", e => {
  e.preventDefault();
  const name = document.getElementById("mName");
  const phone = document.getElementById("mPhone");
  if (!name.reportValidity() || !phone.reportValidity()) return;
  document.getElementById("doneText").textContent =
    `${activeRoom.name}, ${fmtDate(checkin.value)} – ${fmtDate(checkout.value)}. We'll send the details to ${phone.value} on WhatsApp.`;
  modalForm.hidden = true;
  modalDone.hidden = false;
});

document.getElementById("doneClose").addEventListener("click", () => modal.close());
modal.addEventListener("click", e => { if (e.target === modal) modal.close(); });
