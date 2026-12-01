// Координаты каждого из 31 окошка в процентах от размеров твоей картинки
const SLOTS = [
  // Ряд 1: 1, 2, три
  { day: 1,  left: 4.5,  top: 32.0, width: 22.0, height: 4.4 },
  { day: 2,  left: 28.0, top: 32.0, width: 21.5, height: 4.4 },
  { day: 3,  left: 51.0, top: 32.0, width: 44.5, height: 4.4 },

  // Ряд 2: 4, 5 (звезда), 6
  { day: 4,  left: 4.5,  top: 36.8, width: 44.5, height: 4.4 },
  { day: 5,  left: 51.0, top: 36.8, width: 21.5, height: 4.4 },
  { day: 6,  left: 74.0, top: 36.8, width: 21.5, height: 4.4 },

  // Ряд 3–4: 7 (высокая), 8, 9, 10, 11, 12
  { day: 7,  left: 4.5,  top: 41.6, width: 22.0, height: 9.2 },
  { day: 8,  left: 28.0, top: 41.6, width: 21.5, height: 4.4 },
  { day: 9,  left: 51.0, top: 41.6, width: 44.5, height: 4.4 },
  { day: 10, left: 28.0, top: 46.4, width: 21.5, height: 4.4 },
  { day: 11, left: 51.0, top: 46.4, width: 21.5, height: 4.4 },
  { day: 12, left: 74.0, top: 46.4, width: 21.5, height: 4.4 },

  // Ряд 5: 13, 14, 15
  { day: 13, left: 4.5,  top: 51.2, width: 22.0, height: 4.4 },
  { day: 14, left: 28.0, top: 51.2, width: 44.5, height: 4.4 },
  { day: 15, left: 74.0, top: 51.2, width: 21.5, height: 4.4 },

  // Ряд 6: 16, 17, 18
  { day: 16, left: 4.5,  top: 56.0, width: 44.5, height: 4.4 },
  { day: 17, left: 51.0, top: 56.0, width: 21.5, height: 4.4 },
  { day: 18, left: 74.0, top: 56.0, width: 21.5, height: 4.4 },

  // Ряд 7: 19, 20 (звезда), 21
  { day: 19, left: 4.5,  top: 60.8, width: 22.0, height: 4.4 },
  { day: 20, left: 28.0, top: 60.8, width: 21.5, height: 4.4 },
  { day: 21, left: 51.0, top: 60.8, width: 44.5, height: 4.4 },

  // Ряд 8–9: 22, 23, 24 (высокая), 25, 26, 27
  { day: 22, left: 4.5,  top: 65.6, width: 44.5, height: 4.4 },
  { day: 23, left: 51.0, top: 65.6, width: 21.5, height: 4.4 },
  { day: 24, left: 74.0, top: 65.6, width: 21.5, height: 9.2 },
  { day: 25, left: 4.5,  top: 70.4, width: 22.0, height: 4.4 },
  { day: 26, left: 28.0, top: 70.4, width: 21.5, height: 4.4 },
  { day: 27, left: 51.0, top: 70.4, width: 21.5, height: 4.4 },

  // Ряд 10: 28, 29, 30
  { day: 28, left: 4.5,  top: 75.2, width: 22.0, height: 4.4 },
  { day: 29, left: 28.0, top: 75.2, width: 44.5, height: 4.4 },
  { day: 30, left: 74.0, top: 75.2, width: 21.5, height: 4.4 },

  // Ряд 11: 31 (большое финальное окошко)
  { day: 31, left: 4.5,  top: 80.2, width: 91.0, height: 10.2 }
];

// Получаем точное московское время (UTC+3)
async function getMoscowDate() {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 2500);
    const res = await fetch("https://worldtimeapi.org/api/timezone/Europe/Moscow", {
      signal: controller.signal
    });
    clearTimeout(timeout);
    if (res.ok) {
      const data = await res.json();
      const datePart = data.datetime.split("T")[0];
      const [year, month, day] = datePart.split("-").map(Number);
      return { year, month, day };
    }
  } catch (e) {
    // Фоллбэк: переводим локальное время устройства в UTC+3
  }

  const now = new Date();
  const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
  const mskDate = new Date(utcMs + 3 * 3600000);
  return {
    year: mskDate.getFullYear(),
    month: mskDate.getMonth() + 1,
    day: mskDate.getDate()
  };
}

// Загружаем список уже открытых окошек из памяти браузера
function getOpenedDays() {
  try {
    return JSON.parse(localStorage.getItem("advent_opened_2026") || "[]");
  } catch {
    return [];
  }
}

function saveOpenedDay(day) {
  const opened = getOpenedDays();
  if (!opened.includes(day)) {
    opened.push(day);
    localStorage.setItem("advent_opened_2026", JSON.stringify(opened));
  }
}

function showToast(text) {
  const toast = document.getElementById("toast");
  toast.textContent = text;
  toast.classList.add("show");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2400);
}

function openGiftModal(day) {
  const gift = GIFTS[day] || {
    title: `${day} декабря`,
    text: "Сюрприз уже в пути! Загляни чуть позже ❤️",
    image: ""
  };

  document.getElementById("modalDate").textContent = gift.title || `${day} декабря`;
  const body = document.getElementById("modalBody");
  body.innerHTML = "";

  if (gift.text) {
    const p = document.createElement("p");
    p.textContent = gift.text;
    body.appendChild(p);
  }

  if (gift.image) {
    const img = document.createElement("img");
    img.src = gift.image;
    img.alt = gift.title;
    body.appendChild(img);
  }

  document.getElementById("modalBackdrop").classList.add("open");
}

async function initCalendar() {
  const msk = await getMoscowDate();

  let maxAvailableDay = 0;
  if (msk.month === 12) {
    maxAvailableDay = msk.day;
  } else if (msk.month < 12) {
    maxAvailableDay = 0;
  } else {
    maxAvailableDay = 31;
  }

  const daysLeft = msk.month === 12 ? Math.max(0, 31 - msk.day) : 0;
  document.getElementById("countdownNumber").textContent = daysLeft;

  const layer = document.getElementById("windowsLayer");
  const openedDays = getOpenedDays();

  SLOTS.forEach((slot) => {
    const el = document.createElement("div");
    el.className = "window-slot";
    el.style.left = `${slot.left}%`;
    el.style.top = `${slot.top}%`;
    el.style.width = `${slot.width}%`;
    el.style.height = `${slot.height}%`;

    const isUnlocked = slot.day <= maxAvailableDay;

    if (!isUnlocked) {
      el.classList.add("locked");
      el.addEventListener("click", () => {
        showToast(`Не подглядывать! Откроется ${slot.day} декабря ❤️`);
      });
    } else {
      el.classList.add("unlocked");
      if (openedDays.includes(slot.day)) {
        el.classList.add("opened");
      }
      el.addEventListener("click", () => {
        saveOpenedDay(slot.day);
        el.classList.add("opened");
        openGiftModal(slot.day);
      });
    }

    layer.appendChild(el);
  });
}

document.getElementById("modalClose").addEventListener("click", () => {
  document.getElementById("modalBackdrop").classList.remove("open");
});

document.getElementById("modalBackdrop").addEventListener("click", (e) => {
  if (e.target.id === "modalBackdrop") {
    e.target.classList.remove("open");
  }
});

initCalendar();
