"use strict";

const $ = (id) => document.getElementById(id);
const stateKey = "coding-academy-missions-v1";
const filesOnDisk = location.protocol === "file:";
let saved;
try {
  saved = JSON.parse(localStorage.getItem(stateKey)) ?? {};
} catch {
  saved = {};
}
const progress = new Map(missionDecks.map(({ id, cards }) => {
  const stamps = saved.progress?.[id];
  return [id, new Set(Array.isArray(stamps)
    ? stamps.filter((index) => Number.isInteger(index) && index >= 0 && index < cards.length)
    : [])];
}));
const lesson = $("lesson");
const options = missionDecks.map((deck) => new Option(`${deck.id}｜${deck.title}`, deck.id));
lesson.replaceChildren(...options);
const params = new URLSearchParams(location.search);
const requested = params.get("lesson") ?? saved.lesson;
let deck = missionDecks.find(({ id }) => id === requested) ?? missionDecks[0];
let index = 0;

function save() {
  try {
    localStorage.setItem(stateKey, JSON.stringify({
      lesson: deck.id,
      progress: Object.fromEntries([...progress].map(([id, stamps]) => [id, [...stamps]])),
    }));
    return true;
  } catch {
    return false;
  }
}

function node(tag, text, className) {
  const element = document.createElement(tag);
  element.textContent = text;
  if (className) element.className = className;
  return element;
}

function materialUrl(name) {
  return filesOnDisk ? `../../content/lessons/${deck.id}/${name}` : `../materials/${deck.id}/${name}`;
}

function showLesson() {
  lesson.value = deck.id;
  $("chapter-number").textContent = `Scratch → Python · 第 ${deck.id} 堂`;
  $("chapter").textContent = deck.title;
  $("brief").textContent = deck.brief;
  $("starter").href = `../scratch/${deck.id}/starter.sb3`;
  $("starter").download = `coding-academy-${deck.id}-starter.sb3`;
  $("env-guide").hidden = deck.id !== "01";
  $("env-guide").open = false;
  $("warmup").hidden = deck.id !== "01";
  $("warmup").open = false;
  $("practice-files").hidden = !lessonNotes[deck.id];
  $("practice-file").href = materialUrl("practice.py");
  $("practice-file").textContent = filesOnDisk ? "看 Python 練習原始碼 ↗" : "取 Python 練習檔 ↓";
  $("python-file").href = materialUrl("comparison.py");
  $("python-file").textContent = filesOnDisk ? "查看 Python 原始碼 ↗" : "下載 Python 檔 ↓";
  if (filesOnDisk) {
    for (const id of ["python-file", "practice-file"]) {
      $(id).removeAttribute("download");
      $(id).target = "_blank";
      $(id).rel = "noopener";
    }
    $("python-local-help").hidden = false;
    $("python-local-help").textContent = ` 檔案位於 content/lessons/${deck.id}/comparison.py。`;
  }
  $("next-lesson").hidden = deck === missionDecks.at(-1);
  const stamps = progress.get(deck.id);
  const next = deck.cards.findIndex((_, number) => !stamps.has(number));
  index = next < 0 ? deck.cards.length - 1 : next;
  showTask();
  renderStudy(deck.id, stamps.size > 0 || params.get("view") === "practice");
}

function showTask(focusTarget) {
  const task = deck.cards[index];
  const stamps = progress.get(deck.id);
  const earned = stamps.has(index);
  $("task-number").textContent = task.phase
    ? `任務 ${index + 1} / ${deck.cards.length} · ${task.phase}`
    : `任務 ${index + 1} / ${deck.cards.length}`;
  $("task-title").textContent = task.title;
  $("progress-count").textContent = `已蓋章 ${stamps.size} / ${deck.cards.length}`;
  $("progress-note").textContent = "完成後自己打勾";
  $("steps").replaceChildren(...deck.cards.map(({ title }, number) => {
    const stamp = stamps.has(number);
    const step = node("button", stamp ? `✓ ${number + 1}` : `${number + 1}`, "step");
    step.type = "button";
    step.setAttribute("aria-label", `任務 ${number + 1}，${title}${stamp ? "，已完成" : ""}`);
    if (number === index) step.setAttribute("aria-current", "step");
    step.classList.toggle("stamped", stamp);
    step.addEventListener("click", () => goTo(number));
    return step;
  }));

  const [question, choices, answer, feedback] = task.guess;
  $("question").textContent = question;
  $("feedback").textContent = "";
  $("feedback").className = "feedback";
  $("choices").replaceChildren(...choices.map((choice, number) => {
    const button = node("button", choice, "choice");
    button.type = "button";
    button.setAttribute("aria-pressed", "false");
    button.addEventListener("click", () => {
      for (const other of $("choices").children) {
        other.setAttribute("aria-pressed", String(other === button));
      }
      $("feedback").textContent = number === answer ? `答對了。 ${feedback}` : "再猜一次，或到左邊試給自己看。";
      $("feedback").className = number === answer ? "feedback correct" : "feedback retry";
    });
    return button;
  }));
  showScratchSteps(scratchSteps[deck.id]?.[index] ?? []);
  $("blocks").replaceChildren(...task.blocks.map(([color, label, block]) => {
    const tile = node("div", "", `block ${color}`);
    tile.append(node("small", label), node("strong", block));
    return tile;
  }));
  $("actions").replaceChildren(...task.actions.map((action) => node("li", action)));
  $("check").textContent = task.check;
  $("hint-text").textContent = task.hint;
  $("python-code").firstElementChild.textContent = task.python[0];
  $("python-note").textContent = task.python[1];
  $("hint").open = false;
  $("python").open = false;
  preparePythonLab(task);

  $("previous").disabled = index === 0;
  $("next").hidden = !earned || index === deck.cards.length - 1;
  $("complete").disabled = earned;
  $("complete").textContent = earned ? "這張已蓋章 ✓" : "我在 Scratch 做到了 ✓";
  $("badge").textContent = deck.badge;
  $("remix").textContent = deck.remix;
  $("deliver").hidden = !deck.deliver;
  $("deliver").textContent = deck.deliver ?? "";
  $("reward").hidden = stamps.size < deck.cards.length;
  if (focusTarget) $(focusTarget).focus();
}

function showScratchSteps(frames) {
  const section = $("scratch-steps");
  const picker = $("scratch-step-picker");
  section.hidden = frames.length === 0;
  picker.replaceChildren();
  if (section.hidden) return;

  function showFrame(stepIndex) {
    const frame = frames[stepIndex];
    const url = `./screenshots/${frame.src}`;
    $("scratch-frame-title").textContent = frame.title;
    $("scratch-frame-instruction").textContent = frame.instruction;
    $("scratch-frame-link").href = url;

    const image = $("scratch-frame-image");
    image.alt = `Scratch 編輯器截圖。紅圈標出「${frame.title}」所指的位置。`;
    image.width = frame.width;
    image.height = frame.height;
    image.src = url;
    for (const [number, button] of Array.from(picker.children).entries()) {
      button.setAttribute("aria-pressed", String(number === stepIndex));
    }
  }

  for (const stepIndex of frames.keys()) {
    const button = node("button", `Step ${stepIndex + 1}`, "scratch-step");
    button.type = "button";
    button.setAttribute("aria-controls", "scratch-frame");
    button.addEventListener("click", () => showFrame(stepIndex));
    picker.append(button);
  }
  showFrame(0);
}

function goTo(number) {
  index = number;
  showTask("task-title");
}

function selectLesson(id) {
  deck = missionDecks.find((item) => item.id === id) ?? deck;
  if (!filesOnDisk) {
    const url = new URL(location.href);
    url.searchParams.set("lesson", deck.id);
    history.replaceState(null, "", url);
  }
  save();
  $("status").textContent = `已開啟第 ${deck.id} 堂。`;
  showLesson();
}

const directions = { w: [0, 20], a: [-20, 0], s: [0, -20], d: [20, 0] };
const mazeWalls = [
  [-104, -80, -180, 35], [48, 72, -35, 180], [-240, -228, -180, 180],
  [228, 240, -180, 180], [-240, 240, -180, -168], [-240, 240, 168, 180],
];
const mazeGoal = [160, 200, -20, 20];

function touchesBox(x, y, [left, right, bottom, top]) {
  return x + 12 > left && x - 12 < right && y + 12 > bottom && y - 12 < top;
}

function preparePythonLab(task) {
  const { lab, asymmetric = false } = task;
  $("python-lab").hidden = !lab;
  for (const kind of ["speech", "route", "dance", "maze"]) {
    $("lab-" + kind).hidden = kind !== lab;
    $("lab-" + kind).disabled = kind !== lab;
  }
  $("speech-text").value = "我是畫畫隊隊長！";
  $("route-keys").value = task.routeInput ?? "";
  $("maze-keys").value = task.mazeInput ?? "";
  $("dance-rounds").value = task.rounds ?? 3;
  $("dance-delay").value = task.waitB ?? task.delay ?? 0.4;
  $("dance-delay-a").value = task.waitA ?? task.delay ?? 0.4;
  $("dance-delay-label").textContent = asymmetric ? "B 等待" : "每次等待";
  $("dance-delay-a-label").hidden = !asymmetric;
  $("dance-delay-a").disabled = !asymmetric;
  showOutput("", []);
}

function showOutput(summary, output) {
  $("lab-summary").textContent = summary;
  $("lab-output").textContent = output.join("\n");
  $("lab-output").hidden = output.length === 0;
}

function previewRoute() {
  const route = $("route-keys").value.trim().toLowerCase();
  if (!route) {
    showOutput("先輸入方向，例如 d d w。", []);
    return;
  }
  let x = 0;
  let y = 0;
  let ignored = 0;
  const output = ["起點 (0, 0)"];
  for (const key of route.split(/\s+/)) {
    if (!Object.hasOwn(directions, key)) {
      output.push(`略過 ${key}，請用 w、a、s、d。`);
      ignored++;
      continue;
    }
    const [dx, dy] = directions[key];
    x = Math.max(-240, Math.min(240, x + dx));
    y = Math.max(-180, Math.min(180, y + dy));
    output.push(`${key} → (${x}, ${y})`);
  }
  showOutput(`終點 (${x}, ${y})${ignored ? `，略過 ${ignored} 個指令` : ""}`, output);
}

function previewDance() {
  const rounds = Number($("dance-rounds").value);
  const waitB = Number($("dance-delay").value);
  const waitA = $("dance-delay-a").disabled ? waitB : Number($("dance-delay-a").value);
  const output = ["起始姿勢 A"];
  for (let round = 1; round <= rounds; round++) {
    output.push(`第 ${round} 回合：姿勢 B`, `第 ${round} 回合：姿勢 A`);
  }
  const totalWait = (rounds * (waitB + waitA)).toFixed(1).replace(/\.0$/, "");
  showOutput(`${rounds} 回合・${rounds * 2} 次切換・等待共 ${totalWait} 秒`, output);
}

function previewMaze() {
  const route = $("maze-keys").value.trim().toLowerCase();
  if (!route) {
    showOutput("先輸入迷宮方向，例如 d d d d。", []);
    return;
  }
  let x = -180;
  let y = 0;
  let blocked = 0;
  let cleared = false;
  let ignored = 0;
  const output = ["起點 (-180, 0)"];
  for (const key of route.split(/\s+/)) {
    if (!Object.hasOwn(directions, key)) {
      output.push(`略過 ${key}，請用 w、a、s、d。`);
      ignored++;
      continue;
    }
    const [dx, dy] = directions[key];
    const nextX = x + dx;
    const nextY = y + dy;
    if (mazeWalls.some((wall) => touchesBox(nextX, nextY, wall))) {
      blocked++;
      output.push(`${key} → (${x}, ${y}) 撞牆，退回！`);
    } else {
      x = nextX;
      y = nextY;
      const hitGoal = touchesBox(x, y, mazeGoal);
      if (hitGoal) cleared = true;
      output.push(`${key} → (${x}, ${y}) ${hitGoal ? "闖關成功！" : "前進"}`);
    }
  }
  const summary = `終點 (${x}, ${y})・撞牆退回 ${blocked} 次` +
    (cleared ? "・闖關成功！" : "") +
    (ignored ? `・略過 ${ignored} 個指令` : "");
  showOutput(summary, output);
}

$("python-lab").addEventListener("submit", (event) => {
  event.preventDefault();
  const lab = deck.cards[index].lab;
  if (lab === "speech") {
    const speech = $("speech-text").value.trim();
    showOutput(
      speech ? "最後一行換成你的台詞。" : "先寫一句台詞。",
      speech ? ["嗨，我是阿波！", "往右滑到 (105, -30)", speech] : []
    );
  } else if (lab === "route") {
    previewRoute();
  } else if (lab === "dance") {
    previewDance();
  } else if (lab === "maze") {
    previewMaze();
  }
});

lesson.addEventListener("change", () => selectLesson(lesson.value));
$("previous").addEventListener("click", () => goTo(index - 1));
$("next").addEventListener("click", () => goTo(index + 1));
$("next-lesson").addEventListener("click", () => {
  selectLesson(missionDecks[missionDecks.indexOf(deck) + 1].id);
  lesson.focus();
});
$("complete").addEventListener("click", () => {
  const stamps = progress.get(deck.id);
  stamps.add(index);
  const remembered = save();
  const next = deck.cards.findIndex((_, number) => !stamps.has(number));
  $("status").textContent = (next < 0 ? `獲得徽章，${deck.badge}！` : "這張卡蓋章了！") +
    (remembered ? "" : " 這次的進度保留到關閉頁面為止。");
  if (next >= 0) goTo(next);
  else showTask("badge");
});

showLesson();
