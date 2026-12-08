// Точные координаты каждого из 31 окошка под пропорции твоей картинки
const SLOTS = [
  // Ряд 1: 1, 2, три
  { day: 1,  left: 6.8,  top: 31.8, width: 20.6, height: 4.65 },
  { day: 2,  left: 29.0, top: 31.8, width: 20.4, height: 4.65 },
  { day: 3,  left: 51.0, top: 31.8, width: 42.2, height: 4.65 },

  // Ряд 2: 4, 5 (звезда), 6
  { day: 4,  left: 6.8,  top: 36.85, width: 42.6, height: 4.65 },
  { day: 5,  left: 51.0, top: 36.85, width: 20.4, height: 4.65 },
  { day: 6,  left: 73.0, top: 36.85, width: 20.2, height: 4.65 },

  // Ряд 3–4: 7 (высокая), 8, 9, 10, 11, 12
  { day: 7,  left: 6.8,  top: 41.9, width: 20.6, height: 9.7 },
  { day: 8,  left: 29.0, top: 41.9, width: 20.4, height: 4.65 },
  { day: 9,  left: 51.0, top: 41.9, width: 42.2, height: 4.65 },
  { day: 10, left: 29.0, top: 46.95, width: 20.4, height: 4.65 },
  { day: 11, left: 51.0, top: 46.95, width: 20.4, height: 4.65 },
  { day: 12, left: 73.0, top: 46.95, width: 20.2, height: 4.65 },

  // Ряд 5: 13, 14, 15
  { day: 13, left: 6.8,  top: 52.0, width: 20.6, height: 4.65 },
  { day: 14, left: 29.0, top: 52.0, width: 42.4, height: 4.65 },
  { day: 15, left: 73.0, top: 52.0, width: 20.2, height: 4.65 },

  // Ряд 6: 16, 17, 18
  { day: 16, left: 6.8,  top: 57.05, width: 42.6, height: 4.65 },
  { day: 17, left: 51.0, top: 57.05, width: 20.4, height: 4.65 },
  { day: 18, left: 73.0, top: 57.05, width: 20.2, height: 4.65 },

  // Ряд 7: 19, 20 (звезда), 21
  { day: 19, left: 6.8,  top: 62.1, width: 20.6, height: 4.65 },
  { day: 20, left: 29.0, top: 62.1, width: 20.4, height: 4.65 },
  { day: 21, left: 51.0, top: 62.1, width: 42.2, height: 4.65 },

  // Ряд 8–9: 22, 23, 24 (высокая), 25, 26, 27
  { day: 22, left: 6.8,  top: 67.15, width: 42.6, height: 4.65 },
  { day: 23, left: 51.0, top: 67.15, width: 20.4, height: 4.65 },
  { day: 24, left: 73.0, top: 67.15, width: 20.2, height: 9.7 },
  { day: 25, left: 6.8,  top: 72.2, width: 20.6, height: 4.65 },
  { day: 26, left: 29.0, top: 72.2, width: 20.4, height: 4.65 },
  { day: 27, left: 51.0, top: 72.2, width: 20.4, height: 4.65 },

  // Ряд 10: 28, 29, 30
  { day: 28, left: 6.8,  top: 77.25, width: 20.6, height: 4.65 },
  { day: 29, left: 29.0, top: 77.25, width: 42.4, height: 4.65 },
  { day: 30, left: 73.0, top: 77.25, width: 20.2, height: 4.65 },

  // Ряд 11: 31 (большое финальное окошко)
  { day: 31, left: 6.8,  top: 82.3, width: 86.4, height: 10.6 }
];

// Получаем точное московское время (UTC+3) локально без внешних запросов
function getMoscowDate() {
  const now = new Date();
  const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
  const mskDate = new Date(utcMs + 3 * 3600000);
  return {
    year: mskDate.getFullYear(),
    month: mskDate.getMonth() + 1,
    day: mskDate.getDate()
  };
}

// Состояние падающего снега на главной странице
function isSnowEnabled() {
  try {
    return localStorage.getItem("advent_snow_2026") === "1";
  } catch {
    return false;
  }
}

function setSnowEnabled(enabled) {
  try {
    localStorage.setItem("advent_snow_2026", enabled ? "1" : "0");
  } catch {}
  applySnowState(enabled);
}

function ensureSnowLayer() {
  let layer = document.getElementById("snowLayer");
  if (!layer) {
    layer = document.createElement("div");
    layer.id = "snowLayer";
    layer.className = "snow-layer";

    const flakesCount = 46;
    for (let i = 0; i < flakesCount; i++) {
      const flake = document.createElement("span");
      flake.className = "snowflake";
      const size = 4 + (i % 5) * 1.6;
      const left = ((i * 19.7) % 100).toFixed(1);
      const fallDuration = (6.5 + (i % 7) * 1.15).toFixed(2);
      const swayDuration = (2.8 + (i % 4) * 0.7).toFixed(2);
      const delay = (-((i * 1.37) % 8)).toFixed(2);
      const opacity = (0.55 + (i % 4) * 0.13).toFixed(2);

      flake.style.width = `${size}px`;
      flake.style.height = `${size}px`;
      flake.style.left = `${left}%`;
      flake.style.opacity = opacity;
      flake.style.animationDuration = `${fallDuration}s, ${swayDuration}s`;
      flake.style.animationDelay = `${delay}s, ${delay}s`;

      layer.appendChild(flake);
    }

    document.body.appendChild(layer);
  }
  return layer;
}

function applySnowState(enabled) {
  const layer = ensureSnowLayer();
  if (enabled) {
    layer.classList.add("active");
  } else {
    layer.classList.remove("active");
  }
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

// Сохранение отмеченных пунктов чек-листа
function getCheckedItems(day) {
  try {
    return JSON.parse(localStorage.getItem(`advent_checklist_${day}_2026`) || "[]");
  } catch {
    return [];
  }
}

function toggleCheckedItem(day, idx) {
  const checked = getCheckedItems(day);
  const pos = checked.indexOf(idx);
  if (pos === -1) {
    checked.push(idx);
  } else {
    checked.splice(pos, 1);
  }
  localStorage.setItem(`advent_checklist_${day}_2026`, JSON.stringify(checked));
  return checked.includes(idx);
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

  // Переключатель снега на главной странице (например, на 9 декабря)
  if (gift.snowToggleTitle) {
    const heading = document.createElement("div");
    heading.className = "snow-toggle-heading";
    heading.textContent = gift.snowToggleTitle;
    body.appendChild(heading);

    const wrap = document.createElement("div");
    wrap.className = "snow-switch-wrap";

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "snow-switch-btn";
    btn.setAttribute("aria-label", gift.snowToggleTitle);

    const knob = document.createElement("span");
    knob.className = "snow-switch-knob";
    btn.appendChild(knob);

    const status = document.createElement("div");
    status.className = "snow-switch-status";

    const syncBtnUi = (on) => {
      btn.classList.toggle("is-on", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      status.textContent = on
        ? (gift.snowOnLabel || "Снег идёт")
        : (gift.snowOffLabel || "Выключен");
    };

    syncBtnUi(isSnowEnabled());

    btn.addEventListener("click", () => {
      const nextState = !isSnowEnabled();
      setSnowEnabled(nextState);
      syncBtnUi(nextState);
    });

    wrap.appendChild(btn);
    wrap.appendChild(status);
    body.appendChild(wrap);
  }

  // Акцентный список причин (например, на 7 декабря)
  if (gift.reasons && Array.isArray(gift.reasons)) {
    if (gift.reasonsTitle) {
      const h = document.createElement("div");
      h.className = "reasons-heading";
      h.textContent = gift.reasonsTitle;
      body.appendChild(h);
    }

    if (gift.reasonsSubtitle) {
      const sub = document.createElement("div");
      sub.className = "reasons-subtitle";
      sub.textContent = gift.reasonsSubtitle;
      body.appendChild(sub);
    }

    const ul = document.createElement("ul");
    ul.className = "reasons-list";

    gift.reasons.forEach((reasonText, idx) => {
      const li = document.createElement("li");
      li.className = "reasons-item";

      const num = document.createElement("span");
      num.className = "reasons-num";
      num.textContent = `${idx + 1}.`;

      const span = document.createElement("span");
      span.textContent = reasonText;

      li.appendChild(num);
      li.appendChild(span);
      ul.appendChild(li);
    });

    body.appendChild(ul);
  }

  // Интерактивный открывающийся конверт
  if (gift.envelope && gift.envelope.closedImage && gift.envelope.openImage) {
    const stage = document.createElement("div");
    stage.className = "envelope-stage";

    const closedImg = document.createElement("img");
    closedImg.src = gift.envelope.closedImage;
    closedImg.alt = "Закрытый конверт";
    closedImg.className = "envelope-img-closed";

    const openImg = document.createElement("img");
    openImg.src = gift.envelope.openImage;
    openImg.alt = "Открытый конверт";
    openImg.className = "envelope-img-open";

    stage.appendChild(closedImg);
    stage.appendChild(openImg);
    body.appendChild(stage);

    const hint = document.createElement("div");
    hint.className = "envelope-hint";
    hint.textContent = gift.envelope.hint || "Нажми на конверт, чтобы открыть";
    body.appendChild(hint);

    stage.addEventListener("click", () => {
      stage.classList.toggle("is-open");
    });
  }

  // Интерактивный чек-лист
  if (gift.checklist && Array.isArray(gift.checklist)) {
    if (gift.checklistTitle) {
      const h = document.createElement("div");
      h.className = "checklist-heading";
      h.textContent = gift.checklistTitle;
      body.appendChild(h);
    }

    if (gift.checklistSubtitle) {
      const sub = document.createElement("div");
      sub.className = "checklist-subtitle";
      sub.textContent = gift.checklistSubtitle;
      body.appendChild(sub);
    }

    const ul = document.createElement("ul");
    ul.className = "checklist-list";
    const checkedIndices = getCheckedItems(day);

    gift.checklist.forEach((itemText, idx) => {
      const li = document.createElement("li");
      li.className = "checklist-item";
      if (checkedIndices.includes(idx)) {
        li.classList.add("checked");
      }

      const circle = document.createElement("span");
      circle.className = "checklist-circle";

      const span = document.createElement("span");
      span.textContent = itemText;

      li.appendChild(circle);
      li.appendChild(span);

      li.addEventListener("click", () => {
        const isNowChecked = toggleCheckedItem(day, idx);
        li.classList.toggle("checked", isNowChecked);
      });

      ul.appendChild(li);
    });

    body.appendChild(ul);
  }

  if (gift.image) {
    const img = document.createElement("img");
    img.src = gift.image;
    img.alt = gift.title;
    body.appendChild(img);
  }

  document.getElementById("modalBackdrop").classList.add("open");
}

function initCalendar() {
  applySnowState(isSnowEnabled());

  const msk = getMoscowDate();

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
