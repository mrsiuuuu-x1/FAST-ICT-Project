let savedIds = JSON.parse(localStorage.getItem("fast_saved_classes")) || [];

const searchInput = document.getElementById("search-input");
const dayFilter = document.getElementById("day-filter");
const sectionFilter = document.getElementById("section-filter");
const blockFilter = document.getElementById("block-filter");
const classesGrid = document.getElementById("classes-grid");
const resultsMeta = document.getElementById("results-meta");

const freeDaySelect = document.getElementById("free-day");
const freeSlotSelect = document.getElementById("free-slot");
const freeBlockSelect = document.getElementById("free-block");
const freeRoomsGrid = document.getElementById("free-rooms-grid");

const savedGrid = document.getElementById("saved-grid");
const savedCountSpan = document.getElementById("saved-count");
const clashWarning = document.getElementById("clash-warning");

// Initialize slot dropdown
function populateSlotDropdown() {
  TIME_SLOTS.forEach((slot) => {
    const option = document.createElement("option");
    option.value = slot.id;
    option.textContent = `Slot ${slot.id}: ${slot.label}`;
    freeSlotSelect.appendChild(option);
  });
}

// Tab switching
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(btn.dataset.tab).classList.add("active");
  });
});

// Render Class Cards
function renderClasses() {
  const query = searchInput.value.trim().toLowerCase();
  const selectedDay = dayFilter.value;
  const selectedSection = sectionFilter.value;
  const selectedBlock = blockFilter.value;

  const filtered = SCHEDULE_DATA.filter((item) => {
    const matchesDay = item.day === selectedDay;
    const matchesSection = selectedSection === "ALL" || item.section === selectedSection;
    const matchesBlock = selectedBlock === "ALL" || item.block === selectedBlock;
    const matchesQuery =
      item.course.toLowerCase().includes(query) ||
      item.code.toLowerCase().includes(query) ||
      item.instructor.toLowerCase().includes(query) ||
      item.room.toLowerCase().includes(query) ||
      item.section.toLowerCase().includes(query);

    return matchesDay && matchesSection && matchesBlock && matchesQuery;
  });

  resultsMeta.textContent = `Showing ${filtered.length} class(es) on ${selectedDay}`;
  classesGrid.innerHTML = "";

  if (filtered.length === 0) {
    classesGrid.innerHTML = `<p class="meta-bar">No classes found matching your filters.</p>`;
    return;
  }

  filtered.forEach((item) => {
    classesGrid.appendChild(createClassCard(item));
  });
}

function createClassCard(item) {
  const isPinned = savedIds.includes(item.id);
  const card = document.createElement("div");
  card.className = "card";

  card.innerHTML = `
    <div>
      <div class="card-header">
        <span class="badge">${item.section}</span>
        <span class="badge">${item.room} • ${item.block}</span>
      </div>
      <h3 style="margin-top: 0.5rem;">${item.code} - ${item.course}</h3>
    </div>
    <div class="card-details">
      <span><strong>Day:</strong> ${item.day}</span>
      <span><strong>Time:</strong> ${item.time}</span>
      <span><strong>Instructor:</strong> ${item.instructor}</span>
    </div>
    <button class="pin-btn ${isPinned ? "pinned" : ""}" data-id="${item.id}">
      ${isPinned ? "✓ Pinned to My Schedule" : "+ Pin to My Schedule"}
    </button>
  `;

  card.querySelector(".pin-btn").addEventListener("click", () => togglePin(item.id));
  return card;
}

// Pin / Unpin logic with localStorage
function togglePin(id) {
  if (savedIds.includes(id)) {
    savedIds = savedIds.filter((savedId) => savedId !== id);
  } else {
    savedIds.push(id);
  }
  localStorage.setItem("fast_saved_classes", JSON.stringify(savedIds));
  updateSavedCount();
  renderClasses();
  renderSavedSchedule();
}

function updateSavedCount() {
  savedCountSpan.textContent = savedIds.length;
}

// Render Free Rooms
function renderFreeRooms() {
  const day = freeDaySelect.value;
  const slotId = Number(freeSlotSelect.value);
  const block = freeBlockSelect.value;

  const occupiedRooms = SCHEDULE_DATA
    .filter((c) => c.day === day && c.slotId === slotId)
    .map((c) => c.room);

  const availableRooms = CAMPUS_ROOMS.filter((r) => {
    const matchesBlock = block === "ALL" || r.block === block;
    const isFree = !occupiedRooms.includes(r.room);
    return matchesBlock && isFree;
  });

  freeRoomsGrid.innerHTML = "";

  if (availableRooms.length === 0) {
    freeRoomsGrid.innerHTML = `<p class="meta-bar">No empty rooms found for this slot.</p>`;
    return;
  }

  availableRooms.forEach((roomObj) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div class="card-header">
        <h3>${roomObj.room}</h3>
        <span class="badge free">AVAILABLE</span>
      </div>
      <div class="card-details">
        <span><strong>Location:</strong> ${roomObj.block}</span>
        <span><strong>Seating Capacity:</strong> ~${roomObj.capacity} students</span>
        <span><strong>Slot:</strong> ${day}, Slot ${slotId}</span>
      </div>
    `;
    freeRoomsGrid.appendChild(card);
  });
}

// Render Personal Schedule + Clash Detection
function renderSavedSchedule() {
  const pinnedClasses = SCHEDULE_DATA.filter((c) => savedIds.includes(c.id));
  savedGrid.innerHTML = "";

  // Detect clashes (same day + same slotId)
  const seenSlots = new Set();
  const clashes = [];
  pinnedClasses.forEach((c) => {
    const key = `${c.day}-${c.slotId}`;
    if (seenSlots.has(key)) {
      clashes.push(`${c.day} (${c.time})`);
    }
    seenSlots.add(key);
  });

  if (clashes.length > 0) {
    clashWarning.textContent = `Timetable Clash Detected on: ${[...new Set(clashes)].join(", ")}`;
    clashWarning.classList.remove("hidden");
  } else {
    clashWarning.classList.add("hidden");
  }

  if (pinnedClasses.length === 0) {
    savedGrid.innerHTML = `<p class="meta-bar">No classes pinned yet. Go to "Find Classes" to add your timetable.</p>`;
    return;
  }

  pinnedClasses.forEach((item) => {
    savedGrid.appendChild(createClassCard(item));
  });
}

// Event Listeners
[searchInput, dayFilter, sectionFilter, blockFilter].forEach((el) => {
  el.addEventListener("input", renderClasses);
  el.addEventListener("change", renderClasses);
});

[freeDaySelect, freeSlotSelect, freeBlockSelect].forEach((el) => {
  el.addEventListener("change", renderFreeRooms);
});

document.getElementById("clear-saved-btn").addEventListener("click", () => {
  savedIds = [];
  localStorage.setItem("fast_saved_classes", JSON.stringify(savedIds));
  updateSavedCount();
  renderClasses();
  renderSavedSchedule();
});

// Boot
populateSlotDropdown();
updateSavedCount();
renderClasses();
renderFreeRooms();
renderSavedSchedule();