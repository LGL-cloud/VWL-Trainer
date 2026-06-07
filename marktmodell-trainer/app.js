const fields = [
  ["eqPrice", "Gleichgewichtspreis p*", "GE"],
  ["eqQuantity", "Gleichgewichtsmenge x*", "ME"],
  ["consumerRent", "Konsumentenrente", "GE"],
  ["producerRent", "Produzentenrente", "GE"],
  ["welfare", "Wohlfahrt", "GE"],
  ["saturation", "Sättigungsmenge", "ME"],
  ["minPrice", "Mindestpreis", "GE"],
  ["surplusSupply", "Überschussangebot beim angegebenen Preis", "ME"],
  ["surplusDemand", "Überschussnachfrage beim angegebenen Preis", "ME"],
  ["revenue", "Umsatzerlöse im Gleichgewicht", "GE"],
];

const state = {
  task: null,
  attempts: Number(localStorage.getItem("marketTrainerAttempts") || 0),
  solved: Number(localStorage.getItem("marketTrainerSolved") || 0),
};

const $ = (id) => document.getElementById(id);

function randomFrom(values) {
  return values[Math.floor(Math.random() * values.length)];
}

function makeTask() {
  const q = randomFrom([8, 10, 12, 15, 16, 18, 20, 24, 25, 28, 30, 32, 36]);
  const p = randomFrom([5, 6, 7, 8, 9, 10, 12, 14, 15, 16, 18]);
  const b = randomFrom([0.25, 0.5, 0.75, 1]);
  const d = randomFrom([0.25, 0.5, 0.75]);
  const a = p + b * q;
  const c = Math.max(0, p - d * q);
  const highPrice = p + randomFrom([2, 3, 4, 5]);
  const lowPrice = Math.max(c + 1, p - randomFrom([2, 3, 4, 5]));

  return { a, b, c, d, highPrice, lowPrice };
}

function solve(t) {
  const eqQuantity = (t.a - t.c) / (t.b + t.d);
  const eqPrice = t.a - t.b * eqQuantity;
  const saturation = t.a / t.b;
  const minPrice = t.c;
  const consumerRent = ((t.a - eqPrice) * eqQuantity) / 2;
  const producerRent = ((eqPrice - t.c) * eqQuantity) / 2;
  const welfare = consumerRent + producerRent;
  const revenue = eqPrice * eqQuantity;
  const qDemandHigh = Math.max(0, (t.a - t.highPrice) / t.b);
  const qSupplyHigh = Math.max(0, (t.highPrice - t.c) / t.d);
  const qDemandLow = Math.max(0, (t.a - t.lowPrice) / t.b);
  const qSupplyLow = Math.max(0, (t.lowPrice - t.c) / t.d);
  return {
    eqPrice,
    eqQuantity,
    consumerRent,
    producerRent,
    welfare,
    saturation,
    minPrice,
    surplusSupply: Math.max(0, qSupplyHigh - qDemandHigh),
    surplusDemand: Math.max(0, qDemandLow - qSupplyLow),
    revenue,
    qDemandHigh,
    qSupplyHigh,
    qDemandLow,
    qSupplyLow,
  };
}

function de(n, digits = 2) {
  const value = Number(n);
  return value.toLocaleString("de-DE", {
    minimumFractionDigits: value % 1 === 0 ? 0 : Math.min(digits, 2),
    maximumFractionDigits: digits,
  });
}

function parseNumber(value) {
  const cleaned = value.trim().replace(/\s/g, "").replace(",", ".");
  return cleaned === "" ? NaN : Number(cleaned);
}

function fmtFunction(kind, t) {
  const left = kind === "demand" ? "PN(x)" : "PA(x)";
  const intercept = kind === "demand" ? t.a : t.c;
  const slope = kind === "demand" ? t.b : t.d;
  const sign = kind === "demand" ? "-" : "+";
  if (kind === "supply" && intercept === 0) return `${left}=${de(slope)}x`;
  return `${left}=${de(intercept)}${sign}${de(slope)}x`;
}

function renderForm() {
  const form = $("answerForm");
  form.innerHTML = fields
    .map(
      ([key, label, unit]) => `
      <div class="answer-row">
        <label for="${key}">
          <span>${label}</span>
          <span class="unit">${unit}</span>
        </label>
        <input id="${key}" name="${key}" inputmode="decimal" autocomplete="off" data-key="${key}" />
      </div>`,
    )
    .join("");
}

function renderTask() {
  const t = state.task;
  $("demandFunction").textContent = fmtFunction("demand", t);
  $("supplyFunction").textContent = fmtFunction("supply", t);
  fields.forEach(([key]) => {
    const input = $(key);
    input.value = "";
    input.className = "";
  });
  document.querySelector('label[for="surplusSupply"] span:first-child').textContent =
    `Überschussangebot bei p=${de(t.highPrice)}`;
  document.querySelector('label[for="surplusDemand"] span:first-child').textContent =
    `Überschussnachfrage bei p=${de(t.lowPrice)}`;
  $("feedback").className = "feedback";
  $("feedback").innerHTML = `Berechne alle Größen. Nutze für das Überschussangebot p=${de(t.highPrice)} und für die Überschussnachfrage p=${de(t.lowPrice)}.`;
  renderTable();
  renderSteps(false);
  drawChart();
}

function renderTable() {
  const t = state.task;
  const maxX = Math.ceil(Math.min(solve(t).saturation, 60));
  $("tableRange").textContent = `x = 0 bis ${maxX}`;
  const rows = [];
  for (let x = 0; x <= maxX; x += 1) {
    rows.push([x, t.a - t.b * x, t.c + t.d * x]);
  }
  $("valueTable").innerHTML = `
    <thead><tr><th>x</th><th>PN(x)</th><th>PA(x)</th></tr></thead>
    <tbody>${rows.map((r) => `<tr><td>${r[0]}</td><td>${de(r[1])}</td><td>${de(r[2])}</td></tr>`).join("")}</tbody>`;
}

function renderSteps(showSolution) {
  const t = state.task;
  const s = solve(t);
  const maybe = (value) => (showSolution ? de(value, Number($("roundSelect").value)) : "...");
  const steps = [
    ["Gleichsetzen", `${de(t.a)} - ${de(t.b)}x = ${de(t.c)} + ${de(t.d)}x, daraus x* = ${maybe(s.eqQuantity)} und p* = ${maybe(s.eqPrice)}.`],
    ["Renten", `KR = (Höchstpreis - p*) · x* / 2 = ${maybe(s.consumerRent)}. PR = (p* - Mindestpreis) · x* / 2 = ${maybe(s.producerRent)}.`],
    ["Weitere Größen", `Wohlfahrt = KR + PR = ${maybe(s.welfare)}. Sättigungsmenge = a / b = ${maybe(s.saturation)}. Umsatzerlös = p* · x* = ${maybe(s.revenue)}.`],
    ["Überschüsse", `Bei p=${de(t.highPrice)}: Angebot minus Nachfrage = ${maybe(s.surplusSupply)}. Bei p=${de(t.lowPrice)}: Nachfrage minus Angebot = ${maybe(s.surplusDemand)}.`],
  ];
  $("steps").innerHTML = steps
    .map(([title, body]) => `<div class="step"><strong>${title}</strong><span>${body}</span></div>`)
    .join("");
}

function checkAnswers(showOnly = false) {
  const answers = solve(state.task);
  const digits = Number($("roundSelect").value);
  const tolerance = digits === 0 ? 0.51 : digits === 1 ? 0.06 : 0.015;
  let correct = 0;

  fields.forEach(([key]) => {
    const input = $(key);
    if (showOnly) {
      input.value = de(answers[key], digits);
      input.className = "correct";
      return;
    }
    const value = parseNumber(input.value);
    const ok = Number.isFinite(value) && Math.abs(value - answers[key]) <= tolerance;
    input.className = ok ? "correct" : "wrong";
    if (ok) correct += 1;
  });

  if (showOnly) {
    $("feedback").className = "feedback good";
    $("feedback").textContent = "Die Musterlösung ist eingetragen. Vergleiche besonders die Dreiecksflächen der Renten.";
    renderSteps(true);
    return;
  }

  state.attempts += 1;
  localStorage.setItem("marketTrainerAttempts", state.attempts);
  const feedback = $("feedback");
  if (correct === fields.length) {
    state.solved += 1;
    localStorage.setItem("marketTrainerSolved", state.solved);
    feedback.className = "feedback good";
    feedback.textContent = `Alles richtig. Gelöste Aufgaben: ${state.solved} von ${state.attempts} Versuchen.`;
    renderSteps(true);
  } else if (correct >= fields.length / 2) {
    feedback.className = "feedback mixed";
    feedback.textContent = `${correct} von ${fields.length} richtig. Prüfe vor allem Gleichgewicht, danach lassen sich die Renten sauber ableiten.`;
  } else {
    feedback.className = "feedback bad";
    feedback.textContent = `${correct} von ${fields.length} richtig. Starte mit dem Gleichsetzen der beiden Funktionen und setze x* dann in eine Funktion ein.`;
  }
}

function showHint() {
  const t = state.task;
  const hint =
    $("modeSelect").value === "exam"
      ? `Erster Schritt: ${de(t.a)} - ${de(t.b)}x = ${de(t.c)} + ${de(t.d)}x.`
      : `Bringe die x-Terme auf eine Seite: ${de(t.a - t.c)} = ${de(t.b + t.d)}x. Danach entstehen KR und PR als Dreiecksflächen.`;
  $("feedback").className = "feedback mixed";
  $("feedback").textContent = hint;
}

function drawChart() {
  const canvas = $("chart");
  const ctx = canvas.getContext("2d");
  const t = state.task;
  const s = solve(t);
  const w = canvas.width;
  const h = canvas.height;
  const pad = { l: 70, r: 28, t: 28, b: 58 };
  const maxX = Math.ceil(Math.max(s.saturation, s.eqQuantity * 1.25));
  const maxY = Math.ceil(Math.max(t.a, t.c + t.d * maxX, t.highPrice) * 1.12);
  const sx = (x) => pad.l + (x / maxX) * (w - pad.l - pad.r);
  const sy = (y) => h - pad.b - (y / maxY) * (h - pad.t - pad.b);

  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = "#fbfdff";
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = "#dbe4ee";
  ctx.lineWidth = 1;
  ctx.font = "14px Segoe UI, Arial";
  ctx.fillStyle = "#607080";
  for (let i = 0; i <= 5; i += 1) {
    const xVal = (maxX / 5) * i;
    const yVal = (maxY / 5) * i;
    ctx.beginPath();
    ctx.moveTo(sx(xVal), pad.t);
    ctx.lineTo(sx(xVal), h - pad.b);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(pad.l, sy(yVal));
    ctx.lineTo(w - pad.r, sy(yVal));
    ctx.stroke();
    ctx.fillText(de(xVal, 0), sx(xVal) - 8, h - 26);
    ctx.fillText(de(yVal, 0), 18, sy(yVal) + 4);
  }

  ctx.strokeStyle = "#17202a";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(pad.l, pad.t);
  ctx.lineTo(pad.l, h - pad.b);
  ctx.lineTo(w - pad.r, h - pad.b);
  ctx.stroke();
  ctx.fillText("Preis p", 12, 24);
  ctx.fillText("Menge x", w - 92, h - 18);

  ctx.fillStyle = "rgba(23,105,170,0.12)";
  ctx.beginPath();
  ctx.moveTo(sx(0), sy(t.a));
  ctx.lineTo(sx(s.eqQuantity), sy(s.eqPrice));
  ctx.lineTo(sx(0), sy(s.eqPrice));
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "rgba(212,87,69,0.13)";
  ctx.beginPath();
  ctx.moveTo(sx(0), sy(t.c));
  ctx.lineTo(sx(s.eqQuantity), sy(s.eqPrice));
  ctx.lineTo(sx(0), sy(s.eqPrice));
  ctx.closePath();
  ctx.fill();

  drawLine(ctx, sx(0), sy(t.a), sx(maxX), sy(t.a - t.b * maxX), "#1769aa");
  drawLine(ctx, sx(0), sy(t.c), sx(maxX), sy(t.c + t.d * maxX), "#d45745");
  drawDashed(ctx, sx(s.eqQuantity), sy(s.eqPrice), sx(s.eqQuantity), h - pad.b);
  drawDashed(ctx, pad.l, sy(s.eqPrice), sx(s.eqQuantity), sy(s.eqPrice));

  ctx.fillStyle = "#17202a";
  ctx.beginPath();
  ctx.arc(sx(s.eqQuantity), sy(s.eqPrice), 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillText("E", sx(s.eqQuantity) + 10, sy(s.eqPrice) - 10);
}

function drawLine(ctx, x1, y1, x2, y2, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

function drawDashed(ctx, x1, y1, x2, y2) {
  ctx.save();
  ctx.strokeStyle = "#667789";
  ctx.lineWidth = 1.5;
  ctx.setLineDash([7, 7]);
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.restore();
}

function newTask() {
  state.task = makeTask();
  renderTask();
}

renderForm();
newTask();

$("newTaskBtn").addEventListener("click", newTask);
$("checkBtn").addEventListener("click", () => checkAnswers(false));
$("solutionBtn").addEventListener("click", () => checkAnswers(true));
$("hintBtn").addEventListener("click", showHint);
$("roundSelect").addEventListener("change", () => renderSteps(false));
window.addEventListener("resize", drawChart);
