
const $ = id => document.getElementById(id);
const KEY = "gmaths-v1";

const syllabus = {
  4: ["Numbers and place value", "Addition and subtraction", "Multiplication and division", "Factors and multiples", "Fractions", "Measurement", "Geometry", "Time and money"],
  5: ["Large numbers", "Operations", "Factors and multiples", "Fractions", "Decimals", "Measurement", "Geometry", "Data handling"],
  6: ["Knowing our numbers", "Whole numbers", "Playing with numbers", "Basic geometrical ideas", "Understanding elementary shapes", "Integers", "Fractions", "Decimals", "Data handling", "Mensuration", "Algebra", "Ratio and proportion"],
  7: ["Integers", "Fractions and decimals", "Data handling", "Simple equations", "Lines and angles", "Triangles", "Comparing quantities", "Rational numbers", "Perimeter and area", "Algebraic expressions", "Exponents and powers"],
  8: ["Rational numbers", "Linear equations in one variable", "Quadrilaterals", "Data handling", "Squares and square roots", "Cubes and cube roots", "Comparing quantities", "Algebraic expressions", "Mensuration", "Exponents and powers", "Direct and inverse proportion", "Factorisation"],
  9: ["Number systems", "Polynomials", "Coordinate geometry", "Linear equations in two variables", "Lines and angles", "Triangles", "Quadrilaterals", "Circles", "Heron's formula", "Surface areas and volumes", "Statistics", "Probability"],
  10: ["Real numbers", "Polynomials", "Pair of linear equations", "Quadratic equations", "Arithmetic progressions", "Triangles", "Coordinate geometry", "Trigonometry", "Applications of trigonometry", "Circles", "Areas related to circles", "Surface areas and volumes", "Statistics", "Probability"],
  11: ["Sets", "Relations and functions", "Trigonometric functions", "Complex numbers", "Linear inequalities", "Permutations and combinations", "Binomial theorem", "Sequences and series", "Straight lines", "Conic sections", "Limits and derivatives", "Statistics", "Probability"],
  12: ["Relations and functions", "Inverse trigonometric functions", "Matrices", "Determinants", "Continuity and differentiability", "Applications of derivatives", "Integrals", "Applications of integrals", "Differential equations", "Vector algebra", "Three-dimensional geometry", "Linear programming", "Probability"]
};

let data;
try {
  data = JSON.parse(localStorage.getItem(KEY));
} catch (e) {
  data = null;
}

data = Object.assign({
  cls: 6,
  xp: 0,
  coins: 0,
  played: 0,
  correct: 0,
  best: 0
}, data || {});

let mode = "adventure";
let qs = [];
let idx = 0;
let hit = 0;
let earned = 0;
let loot = 0;
let streak = 0;
let locked = false;

const modes = {
  adventure: ["ADVENTURE MODE", "The Number Isles", "🗺️", "The first gate", "Solve the challenge to unlock the path."],
  racing: ["RACING MODE", "Maths Grand Prix", "🏎️", "Ready, set, solve!", "Correct answers move your racer forward."],
  battle: ["BATTLE MODE", "The Number Arena", "⚔️", "A rival has appeared!", "Every correct answer scores a hit."],
  treasure: ["TREASURE HUNT", "The Lost Vault", "💎", "A vault is locked", "Solve the clues to collect treasure."],
  arena: ["QUIZ ARENA", "The Brain Games", "🏆", "The arena is yours", "Build a streak and beat your best."]
};

function save() {
  localStorage.setItem(KEY, JSON.stringify(data));
  stats();
}

function stats() {
  $("xp").textContent = data.xp;
  $("coins").textContent = data.coins;
  $("played").textContent = data.played;
  $("accuracy").textContent = data.played
    ? Math.round(data.correct / data.played * 100) + "%"
    : "—";
  $("best").textContent = data.best;
  $("level").textContent =
    "LEVEL " + (Math.floor(data.xp / 100) + 1) +
    " • " + (100 - data.xp % 100) + " XP to next level";
  $("levelbar").style.width = (data.xp % 100) + "%";
}

function screen(id) {
  document.querySelectorAll(".screen").forEach(x => {
    x.classList.remove("active");
  });
  $(id).classList.add("active");
  window.scrollTo(0, 0);
}

function topics() {
  const s = $("topic");
  s.innerHTML = '<option value="mixed">Mixed practice</option>';

  syllabus[data.cls].forEach((t, i) => {
    s.add(new Option(t, String(i)));
  });
}

function classUI() {
  const root = $("classes");
  root.innerHTML = "";

  for (let n = 4; n <= 12; n++) {
    const b = document.createElement("button");
    b.innerHTML = "Class <b>" + n + "</b>";
    b.className = n === data.cls ? "selected" : "";

    b.onclick = () => {
      data.cls = n;
      save();
      classUI();
      topics();
    };

    root.append(b);
  }
}

classUI();
topics();
stats();

const rand = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
const pick = a => a[rand(0, a.length - 1)];

function question(cls, topic, i) {
  let a, b, ans, q, why;

  const k = pick(
    cls <= 5
      ? ["add", "mul", "div", "sub", "fraction"]
      : cls <= 8
      ? ["integer", "percent", "equation", "fraction", "area", "ratio"]
      : ["linear", "quadratic", "sequence", "probability", "coordinate", "trig"]
  );

  if (cls <= 5) {
    if (k === "mul") {
      a = rand(2, 12);
      b = rand(2, 12);
      ans = a * b;
      q = `What is ${a} × ${b}?`;
      why = `${a} × ${b} = ${ans}.`;
    } else if (k === "div") {
      b = rand(2, 12);
      ans = rand(2, 12);
      a = b * ans;
      q = `What is ${a} ÷ ${b}?`;
      why = `Because ${b} × ${ans} = ${a}, the answer is ${ans}.`;
    } else if (k === "fraction") {
      b = rand(2, 8);
      let m = rand(2, 5);
      a = rand(1, b - 1);
      ans = a * m;
      q = `What is ${a}/${b} of ${b * m}?`;
      why = `Divide ${b * m} by ${b}, then multiply by ${a}: ${m} × ${a} = ${ans}.`;
    } else {
      a = rand(100, 999);
      b = rand(10, 99);
      ans = k === "sub" ? a - b : a + b;
      q = k === "sub"
        ? `Calculate ${a} − ${b}.`
        : `Calculate ${a} + ${b}.`;
      why = `${a} ${k === "sub" ? "−" : "+"} ${b} = ${ans}.`;
    }
  } else if (cls <= 8) {
    if (k === "integer") {
      a = rand(5, 25);
      b = rand(2, 20);
      ans = a - b;
      q = `Evaluate ${a} + (−${b}).`;
      why = `Adding a negative is subtraction: ${a} − ${b} = ${ans}.`;
    } else if (k === "percent") {
      a = rand(2, 9) * 10;
      b = rand(2, 8) * 10;
      ans = a * b / 100;
      q = `Find ${a}% of ${b}.`;
      why = `${a}% of ${b} = (${a}/100) × ${b} = ${ans}.`;
    } else if (k === "equation") {
      a = rand(2, 9);
      b = rand(2, 15);
      ans = rand(2, 12);
      let c = a * ans + b;
      q = `Solve: ${a}x + ${b} = ${c}.`;
      why = `Subtract ${b}, then divide by ${a}. Therefore x = ${ans}.`;
    } else if (k === "area") {
      a = rand(4, 18);
      b = rand(3, 15);
      ans = a * b;
      q = `A rectangle is ${a} cm by ${b} cm. Find its area.`;
      why = `Area = length × breadth = ${a} × ${b} = ${ans} cm².`;
    } else if (k === "ratio") {
      a = rand(2, 8);
      b = rand(2, 8);
      let m = rand(2, 6);
      ans = b * m;
      q = `The ratio is ${a}:${b}. If the first part is ${a * m}, what is the second part?`;
      why = `Multiply the second part by ${m}: ${b} × ${m} = ${ans}.`;
    } else {
      a = rand(1, 5);
      b = rand(2, 8);
      let c = rand(1, 5);
      let d = rand(2, 8);
      ans = (a * d + c * b) / (b * d);
      q = `Add ${a}/${b} + ${c}/${d}.`;
      why = `Use denominator ${b * d}: (${a * d} + ${c * b})/${b * d} = ${ans}.`;
    }
  } else {
    if (k === "linear") {
      a = rand(2, 9);
      b = rand(2, 15);
      ans = rand(2, 12);
      let c = a * ans + b;
      q = `Solve for x: ${a}x + ${b} = ${c}.`;
      why = `Subtract ${b} from both sides and divide by ${a}. x = ${ans}.`;
    } else if (k === "quadratic") {
      a = rand(2, 8);
      b = rand(2, 9);
      ans = -b;
      q = `One root of x² + ${a + b}x + ${a * b} = 0 is −${a}. Find the other root.`;
      why = `Factor: (x + ${a})(x + ${b}) = 0. The other root is −${b}.`;
    } else if (k === "sequence") {
      a = rand(2, 12);
      b = rand(2, 9);
      ans = a + 4 * b;
      q = `An AP starts ${a}, ${a + b}, ${a + 2 * b}, ... Find its 5th term.`;
      why = `Fifth term = a + 4d = ${a} + 4(${b}) = ${ans}.`;
    } else if (k === "probability") {
      a = rand(1, 5);
      b = rand(6, 12);
      ans = a + "/" + b;
      q = `A bag has ${a} red and ${b - a} blue balls. What is the probability of red?`;
      why = `Probability = favourable outcomes / total outcomes = ${a}/${b}.`;
    } else if (k === "coordinate") {
      a = rand(-5, 8);
      b = rand(-5, 8);
      ans = "(" + a + ", " + b + ")";
      q = `A point is ${a} along x and ${b} along y from origin. Give its coordinates.`;
      why = `Coordinates are written (x, y), so the point is (${a}, ${b}).`;
    } else {
      ans = 5;
      q = "If sin θ = 3/5 and the opposite side is 3, find the hypotenuse.";
      why = "sin θ = opposite / hypotenuse = 3/5. Therefore the hypotenuse is 5.";
    }
  }

  let opts = [String(ans)];

  if (Number.isFinite(Number(ans))) {
    while (opts.length < 4) {
      let v = Number(ans) +
        rand(1, Math.max(4, Math.ceil(Math.abs(Number(ans)) * 0.25))) *
        (Math.random() < 0.5 ? -1 : 1);

      let s = String(
        Number.isInteger(Number(ans))
          ? Math.round(v)
          : Number(v.toFixed(2))
      );

      if (!opts.includes(s)) opts.push(s);
    }
  } else {
    ["0", "1", "2"].forEach(x => opts.push(x));
  }

  opts.sort(() => Math.random() - 0.5);

  return {
    q,
    ans: String(ans),
    why,
    opts,
    topic,
    diff: i < 3 ? "EASY" : i < 7 ? "MEDIUM" : "CHALLENGE"
  };
}

function start(m) {
  mode = m;
  const info = modes[m];

  $("mode-label").textContent = info[0];
  $("game-title").textContent = info[1];
  $("scene-icon").textContent = info[2];
  $("scene-title").textContent = info[3];
  $("scene-copy").textContent = info[4];

  const t = $("topic").value;
  const topic = t === "mixed"
    ? "Mixed practice"
    : syllabus[data.cls][Number(t)];

  qs = Array.from({ length: 10 }, (_, i) =>
    question(data.cls, topic, i)
  );

  idx = 0;
  hit = 0;
  earned = 0;
  loot = 0;
  streak = 0;

  render();
  screen("game");
}

document.querySelectorAll("[data-mode]").forEach(b => {
  b.onclick = () => start(b.dataset.mode);
});

$("quick").onclick = () => start("adventure");

function render() {
  const q = qs[idx];
  locked = false;

  $("qnum").textContent = idx + 1;
  $("roundbar").style.width = (idx * 10) + "%";
  $("qtopic").textContent = q.topic.toUpperCase();
  $("difficulty").textContent = q.diff;
  $("question").textContent = q.q;
  $("feedback").hidden = true;
  $("next").hidden = true;
  $("score").textContent = mode === "arena" ? streak : hit;

  const area = $("answers");
  area.innerHTML = "";

  q.opts.forEach(v => {
    const b = document.createElement("button");
    b.className = "answer";
    b.textContent = v;
    b.onclick = () => check(v, b);
    area.append(b);
  });
}

function check(v, btn) {
  if (locked) return;
  locked = true;

  const q = qs[idx];

  const clean = value =>
    String(value).replace(/\s/g, "");

  const ok = clean(v) === clean(q.ans);

  data.played++;

  if (ok) {
    hit++;
    data.correct++;
    streak++;
    data.best = Math.max(data.best, streak);

    const pts = 10 + (streak >= 3 ? 5 : 0);

    earned += pts;
    loot += 3;
    data.xp += pts;
    data.coins += 3;

    $("feedback").className = "feedback";
    $("feedback").innerHTML =
      `<b>✨ Correct! +${pts} XP and +3 coins</b><br>${q.why}`;
  } else {
    streak = 0;

    $("feedback").className = "feedback bad";
    $("feedback").innerHTML =
      `<b>Not quite — the correct answer is ${q.ans}.</b><br>${q.why}`;
  }

  [...$("answers").children].forEach(x => {
    x.disabled = true;
    if (clean(x.textContent) === clean(q.ans)) {
      x.classList.add("correct");
    }
  });

  if (btn && !ok) btn.classList.add("wrong");

  $("feedback").hidden = false;
  $("next").hidden = false;
  $("next").textContent =
    idx === 9 ? "See results →" : "Continue →";

  $("score").textContent = mode === "arena" ? streak : hit;

  stats();
  save();
}

$("next").onclick = () => {
  idx++;
  if (idx === 10) {
    finish();
  } else {
    render();
  }
};

function finish() {
  $("roundbar").style.width = "100%";
  $("right").textContent = hit + "/10";
  $("earned").textContent = earned;
  $("loot").textContent = loot;

  $("result-title").textContent =
    hit >= 8 ? "Maths champion!" :
    hit >= 5 ? "Great progress!" :
    "Keep going!";

  $("result-sub").textContent =
    `You completed ${modes[mode][1]} for Class ${data.cls}.`;

  $("result-message").textContent =
    hit === 10
      ? "Perfect run! You're on fire."
      : hit >= 7
      ? "Excellent effort. Review tricky explanations and keep levelling up."
      : "Every attempt teaches you something. Try another round and build your skills.";

  screen("result");
}

$("back").onclick = () => screen("home");
$("home").onclick = () => screen("home");
$("again").onclick = () => start(mode);

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

