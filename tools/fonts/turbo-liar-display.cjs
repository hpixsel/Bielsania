// Turbo Liar Display — krój nagłówków zbudowany na literach logotypu "Turbo Liar".
// Użycie: node turbo-liar-display.cjs <plik.otf>
// Zasady z logo (po zdjęciu pochylenia ~17.7°):
//  - mała wysokość x (~połowa wersalika), wysokie wydłużenia
//  - grube, kwadratowe trzonki
//  - asymetryczne zaokrąglenia: duży promień tylko na wybranych narożnikach
//    (u, L: lewy dolny; o, b: prawy dolny; a: oba lewe), reszta ostra
//  - kwadratowa kropka nad i, wygięte ramię r, stopka w a
const opentype = require("opentype.js");
const pc = require("polygon-clipping");
const fs = require("fs");
const path = require("path");

// ---------- metryki ----------
const X = 420; // wysokość x
const A = 710; // wydłużenia górne
const C = 790; // wersaliki
const D = -230; // wydłużenia dolne
const S = 116; // trzonek
const H = 110; // belka pozioma
const R = 210; // duży promień
const Rb = 175; // promień "o/b"
const r = 55; // promień w świetle
const SB = 26; // światło boczne
const SLANT = 0.32; // tan(17.7°)

// ---------- geometria ----------
const SEG = 12;
function rr(x0, y0, x1, y1, rad = 0) {
  let [tl, tr, br, bl] = Array.isArray(rad) ? rad : [rad, rad, rad, rad];
  const m = Math.min(x1 - x0, y1 - y0);
  // pojedynczy promień może sięgać całego boku, suma na boku nie większa niż bok
  const fit = (a, b, len) => (a + b > len ? [(a * len) / (a + b), (b * len) / (a + b)] : [a, b]);
  [tl, tr] = fit(tl, tr, x1 - x0);
  [bl, br] = fit(bl, br, x1 - x0);
  [tl, bl] = fit(tl, bl, y1 - y0);
  [tr, br] = fit(tr, br, y1 - y0);
  void m;
  const pts = [];
  const arc = (cx, cy, rad, a0, a1) => {
    if (rad <= 0.5) return pts.push([cx, cy]);
    for (let i = 0; i <= SEG; i++) {
      const a = a0 + ((a1 - a0) * i) / SEG;
      pts.push([cx + rad * Math.cos(a), cy + rad * Math.sin(a)]);
    }
  };
  const P = Math.PI;
  arc(x0 + bl, y0 + bl, bl, P, 1.5 * P);
  arc(x1 - br, y0 + br, br, 1.5 * P, 2 * P);
  arc(x1 - tr, y1 - tr, tr, 0, 0.5 * P);
  arc(x0 + tl, y1 - tl, tl, 0.5 * P, P);
  return [[...pts, pts[0]]];
}
const rect = (x0, y0, x1, y1) => rr(x0, y0, x1, y1, 0);
function poly(pts) {
  let a = 0;
  for (let i = 0; i < pts.length; i++) {
    const [x1, y1] = pts[i];
    const [x2, y2] = pts[(i + 1) % pts.length];
    a += x1 * y2 - x2 * y1;
  }
  const p = a < 0 ? [...pts].reverse() : pts;
  return [[...p, p[0]]];
}
const diag = (xa, ya, xb, yb, t) =>
  poly([
    [xa - t / 2, ya],
    [xa + t / 2, ya],
    [xb + t / 2, yb],
    [xb - t / 2, yb],
  ]);
const norm = (g) => (g.length && typeof g[0][0][0] === "number" ? [g] : g);
function build(ops) {
  let acc = [];
  for (const [op, g0] of ops) {
    const g = norm(g0);
    if (!g.length) continue;
    if (op === "+") acc = acc.length ? pc.union(acc, g) : g;
    else if (acc.length) acc = pc.difference(acc, g);
  }
  return acc;
}
const U = (...gs) => build(gs.map((g) => ["+", g]));
const shift = (g, dx, dy = 0) => {
  const t = (x) => (Array.isArray(x[0]) ? x.map(t) : [x[0] + dx, x[1] + dy]);
  return t(norm(g));
};
/** rama: zewnętrze z promieniami `o`, światło z promieniami `i`, otwarte boki w `open` */
function frame(x0, y0, x1, y1, o, i = [0, 0, 0, 0], open = "", sx = S, sy = H) {
  const E = 500;
  const ix0 = open.includes("l") ? x0 - E : x0 + sx;
  const ix1 = open.includes("r") ? x1 + E : x1 - sx;
  const iy0 = open.includes("b") ? y0 - E : y0 + sy;
  const iy1 = open.includes("t") ? y1 + E : y1 - sy;
  return build([
    ["+", rr(x0, y0, x1, y1, o)],
    ["-", rr(ix0, iy0, ix1, iy1, i)],
  ]);
}
const Z4 = [0, 0, 0, 0];

// ---------- akcenty ----------
const acute = (cx, base) => poly([[cx - 40, base], [cx + 50, base], [cx + 120, base + 140], [cx + 30, base + 140]]);
const dotMark = (cx, base) => rect(cx - S / 2, base, cx + S / 2, base + S);
// ogonek: mały haczyk pod prawą krawędzią
const ogonek = (xr) => frame(xr - 95, -175, xr + 70, 2, [0, 0, 0, 70], [0, 0, 0, 20], "tr", 80, 70);

// ---------- glify ----------
const g = {};
const def = (ch, adv, shape) => (g[ch] = { adv, shape });
const NOTCH = 0.55 * S;

// rodzina "o/b/p": zaokrąglony tylko prawy dolny
const oBowl = (x0, x1, y0 = 0, y1 = X) => frame(x0, y0, x1, y1, [0, 0, Rb, 0], [0, 0, r, 0]);
// rodzina "a/d/q": zaokrąglone oba lewe
const aBowl = (x0, x1, y0 = 0, y1 = X) => frame(x0, y0, x1, y1, [R, 0, 0, R], [r, 0, 0, r]);
// łuk "n/h/m/r": stopień przy trzonku + zaokrąglony prawy górny
const arch = (x0, x1, top = X) =>
  build([
    ["+", rr(x0 + NOTCH, 0, x1, top, [45, R, 0, 0])],
    ["-", rr(x0 + S, -50, x1 - S, top - H, [0, r, 0, 0])],
  ]);
// "u": zaokrąglony lewy dolny, prawy trzonek kwadratowy
const cup = (x0, x1, top = X) => U(frame(x0, 0, x1, top, [0, 0, 0, R], [0, 0, 0, r], "t"), rect(x1 - S, 0, x1, top));
// ogon pod linią (g, y): lewy dolny zaokrąglony
const tail = (w) => frame(0, D, w, D + 240, [0, 0, 0, R * 0.8], [0, 0, 0, r], "t");

const W = 430;
def("o", W, () => oBowl(0, W));
def("b", W, () => U(rect(0, 0, S, A), oBowl(0, W)));
def("p", W, () => U(rect(0, D, S, X), oBowl(0, W)));
def("a", W + 45, () => U(aBowl(0, W), rect(W - S, 0, W, X), rect(W - S, 0, W + 45, H)));
def("d", W, () => U(aBowl(0, W), rect(W - S, 0, W, A)));
def("q", W, () => U(aBowl(0, W), rect(W - S, D, W, X)));
def("g", W, () => U(aBowl(0, W), rect(W - S, D + H, W, X), tail(W)));
def("n", W, () => U(rect(0, 0, S, X), arch(0, W)));
def("h", W, () => U(rect(0, 0, S, A), arch(0, W)));
def("m", 680, () => U(rect(0, 0, S, X), arch(0, 680), rect(340 - S / 2, 0, 340 + S / 2, X - H + 5)));
def("r", 300, () =>
  U(
    rect(0, 0, S, X),
    build([
      ["+", rr(NOTCH, X - 200, 300, X, [80, 0, 0, 0])],
      ["-", rr(S, X - 600, 500, X - H + 8, [R * 0.55, 0, 0, 0])],
      ["-", rect(S + 1, X - 600, 500, X - 200 + 2)],
    ]),
  ),
);
def("u", 460, () => cup(0, 460));
def("y", 460, () => U(frame(0, 0, 460, X, [0, 0, 0, R], [0, 0, 0, r], "t"), rect(460 - S, D + H, 460, X), tail(460)));
def("c", 400, () => frame(0, 0, 400, X, [R, 0, 0, R], [r, 0, 0, r], "r"));
def("e", W, () => {
  const mid = X * 0.5;
  return build([
    ["+", rr(0, 0, W, X, [R, 0, 0, R])],
    ["-", rr(S, mid + H / 2 - 5, W - S, X - H, [r, 0, 0, 0])],
    ["-", rr(S, H, W + 60, mid - H / 2 + 5, [0, 0, 0, r])],
  ]);
});
const sShape = (w, h) => {
  const mid = h / 2;
  return U(
    frame(0, mid - H / 2, w, h, [R * 0.75, 0, 0, 0], [r, 0, 0, 0], "rb"),
    frame(0, 0, w, mid + H / 2, [0, 0, R * 0.75, 0], [0, 0, r, 0], "lt"),
    rect(0, mid - H / 2, w, mid + H / 2),
  );
};
def("s", 410, () => sShape(410, X));
def("z", 400, () => U(rect(0, X - H, 400, X), rect(0, 0, 400, H), poly([[400 - 150, X - H + 1], [400, X - H + 1], [150, H - 1], [0, H - 1]])));
def("i", S, () => U(rect(0, 0, S, X), dotMark(S / 2, A - S)));
def("j", 250, () => U(frame(-60, D, 250, X, [0, 0, R * 0.7, 0], [0, 0, r, 0], "tl", S, H), dotMark(250 - S / 2, A - S)));
def("l", 250, () => frame(0, 0, 250, A, [0, 0, 0, R * 0.75], [0, 0, 0, r], "tr"));
def("t", 320, () => U(frame(50, 0, 320, A - 70, [0, 0, 0, R * 0.75], [0, 0, 0, r], "tr"), rect(0, X - H, 300, X)));
def("f", 320, () => U(frame(50, 0, 320, A, [R * 0.75, 0, 0, 0], [r, 0, 0, 0], "rb"), rect(0, X - H, 290, X)));
def("k", 430, () => U(rect(0, 0, S, A), diag(S + 15, X * 0.42, 430 - 65, X, 125), diag(S + 30, X * 0.42, 430 - 65, 0, 125), rect(S - 5, X * 0.42 - 55, S + 90, X * 0.42 + 55)));
const vShape = (w, h) => {
  const t = S * 1.18;
  const b = S * 0.62;
  const hIn = h * (1 - (w / 2 - t) / (w / 2 - b));
  return poly([[0, h], [t, h], [w / 2, hIn], [w - t, h], [w, h], [w / 2 + b, 0], [w / 2 - b, 0]]);
};
def("v", 450, () => vShape(450, X));
def("w", 690, () => U(vShape(380, X), shift(vShape(380, X), 310)));
const xShape = (w, h) => U(diag(62, h, w - 62, 0, 132), diag(w - 62, h, 62, 0, 132));
def("x", 440, () => xShape(440, X));

// --- polskie ---
def("ą", W + 45, () => U(g.a.shape(), ogonek(W + 10)));
def("ę", W, () => U(g.e.shape(), ogonek(W - 40)));
def("ć", 400, () => U(g.c.shape(), acute(200, X + 70)));
def("ń", W, () => U(g.n.shape(), acute(W / 2, X + 70)));
def("ó", W, () => U(g.o.shape(), acute(W / 2, X + 70)));
def("ś", 410, () => U(g.s.shape(), acute(205, X + 70)));
def("ź", 400, () => U(g.z.shape(), acute(200, X + 70)));
def("ż", 400, () => U(g.z.shape(), dotMark(200, X + 80)));
def("ł", 300, () => U(shift(g.l.shape(), 50), poly([[0, 250], [210, 400], [210, 510], [0, 360]])));

// --- wersaliki ---
const WC = 470;
def("T", WC, () => U(rect(0, C - H, WC, C), rect(WC * 0.42 - S / 2, 0, WC * 0.42 + S / 2, C)));
def("L", WC - 20, () => frame(0, 0, WC - 20, C, [0, 0, 0, R], [0, 0, 0, r], "tr"));
def("E", WC - 30, () => U(frame(0, 0, WC - 30, C, [0, 0, 0, R], [0, 0, 0, r], "r"), rect(0, C * 0.5 - H / 2, WC - 80, C * 0.5 + H / 2)));
def("F", WC - 40, () => U(rect(0, 0, S, C), rect(0, C - H, WC - 40, C), rect(0, C * 0.5 - H / 2, WC - 90, C * 0.5 + H / 2)));
def("I", S, () => rect(0, 0, S, C));
def("H", WC, () => U(rect(0, 0, S, C), rect(WC - S, 0, WC, C), rect(0, C * 0.5 - H / 2, WC, C * 0.5 + H / 2)));
def("O", WC + 20, () => frame(0, 0, WC + 20, C, [R, 0, R, 0], [r, 0, r, 0]));
def("Q", WC + 20, () => U(frame(0, 0, WC + 20, C, [R, 0, R, 0], [r, 0, r, 0]), rect(WC + 20 - S, -110, WC + 20 + 40, 40)));
def("C", WC - 10, () => frame(0, 0, WC - 10, C, [R, 0, 0, R], [r, 0, 0, r], "r"));
def("G", WC + 10, () => U(frame(0, 0, WC + 10, C, [R, 0, 0, R], [r, 0, 0, r], "r"), rect(WC + 10 - S, 0, WC + 10, C * 0.46), rect(WC * 0.48, C * 0.46 - H, WC + 10, C * 0.46)));
def("D", WC + 10, () => frame(0, 0, WC + 10, C, [0, R, R, 0], [0, r, r, 0]));
def("B", WC, () => U(rect(0, 0, S, C), frame(0, C * 0.5 - H / 2, WC - 30, C, [0, 0, Rb, 0], [0, 0, r, 0]), frame(0, 0, WC, C * 0.5 + H / 2, [0, 0, Rb, 0], [0, 0, r, 0])));
def("P", WC, () => U(rect(0, 0, S, C), frame(0, C * 0.42, WC, C, [0, 0, Rb, 0], [0, 0, r, 0])));
def("R", WC, () => U(g.P.shape(), diag(WC * 0.45, C * 0.42 + H / 2, WC - S * 0.62, 0, S * 1.25)));
def("A", WC + 10, () => U(frame(0, 0, WC + 10, C, [R, 0, 0, 0], [r, 0, 0, 0], "b"), rect(0, C * 0.42 - H / 2, WC + 10, C * 0.42 + H / 2)));
def("M", 690, () => U(frame(0, 0, 690, C, [R, 0, 0, 0], [r, 0, 0, 0], "b"), rect(345 - S / 2, 0, 345 + S / 2, C - H + 5)));
def("N", WC + 10, () => U(rect(0, 0, S, C), rect(WC + 10 - S, 0, WC + 10, C), poly([[0, C], [S + 50, C], [WC + 10, 0], [WC + 10 - S - 50, 0]])));
def("U", WC + 10, () => cup(0, WC + 10, C));
def("J", WC - 40, () => U(frame(0, 0, WC - 40, C * 0.42, [0, 0, 0, R], [0, 0, 0, r], "t"), rect(WC - 40 - S, 0, WC - 40, C)));
def("K", WC, () => U(rect(0, 0, S, C), diag(S + 20, C * 0.44, WC - 70, C, 140), diag(S + 40, C * 0.44, WC - 70, 0, 140), rect(S - 5, C * 0.44 - 60, S + 110, C * 0.44 + 60)));
def("S", WC - 10, () => sShape(WC - 10, C));
def("V", WC + 40, () => vShape(WC + 40, C));
def("W", 800, () => U(vShape(440, C), shift(vShape(440, C), 360)));
def("X", WC + 30, () => xShape(WC + 30, C));
def("Y", WC + 30, () => U(build([["+", vShape(WC + 30, C)], ["-", rect(-10, -10, WC + 60, C * 0.44)]]), rect((WC + 30) / 2 - S / 2, 0, (WC + 30) / 2 + S / 2, C * 0.47)));
def("Z", WC - 10, () => U(rect(0, C - H, WC - 10, C), rect(0, 0, WC - 10, H), poly([[WC - 10 - 155, C - H + 1], [WC - 10, C - H + 1], [155, H - 1], [0, H - 1]])));
def("Ą", WC + 10, () => U(g.A.shape(), ogonek(WC + 10)));
def("Ę", WC - 30, () => U(g.E.shape(), ogonek(WC - 60)));
def("Ć", WC - 10, () => U(g.C.shape(), acute((WC - 10) / 2, C + 50)));
def("Ń", WC + 10, () => U(g.N.shape(), acute((WC + 10) / 2, C + 50)));
def("Ó", WC + 20, () => U(g.O.shape(), acute((WC + 20) / 2, C + 50)));
def("Ś", WC - 10, () => U(g.S.shape(), acute((WC - 10) / 2, C + 50)));
def("Ź", WC - 10, () => U(g.Z.shape(), acute((WC - 10) / 2, C + 50)));
def("Ż", WC - 10, () => U(g.Z.shape(), dotMark((WC - 10) / 2, C + 60)));
def("Ł", WC + 20, () => U(shift(g.L.shape(), 40), poly([[0, 260], [240, 420], [240, 530], [0, 370]])));

// --- cyfry ---
const N = 430;
const DG = 680;
def("0", N, () => frame(0, 0, N, DG, [R, 0, R, 0], [r, 0, r, 0]));
def("1", 280, () => U(rect(280 - S, 0, 280, DG), rect(0, DG - H, 280, DG)));
def("2", N, () => U(frame(0, DG / 2 - H / 2, N, DG, [0, R, 0, 0], [0, r, 0, 0], "lb"), frame(0, 0, N, DG / 2 + H / 2, Z4, Z4, "rt"), rect(0, DG / 2 - H / 2, N, DG / 2 + H / 2)));
def("3", N, () => U(frame(0, 0, N, DG, [0, R, R, 0], [0, r, r, 0], "l"), rect(N * 0.3, DG / 2 - H / 2, N, DG / 2 + H / 2)));
def("4", N, () => U(rect(0, DG * 0.32, S, DG), rect(0, DG * 0.32, N, DG * 0.32 + H), rect(N - S - 20, 0, N - 20, DG * 0.72)));
def("5", N, () => U(frame(0, DG / 2 - H / 2, N, DG, Z4, Z4, "rb"), frame(0, 0, N, DG / 2 + H / 2, [0, 0, R, 0], [0, 0, r, 0], "lt"), rect(0, DG / 2 - H / 2, N, DG / 2 + H / 2)));
def("6", N, () => U(frame(0, 0, N, DG, [R, 0, 0, 0], [r, 0, 0, 0], "rb"), frame(0, 0, N, DG * 0.56, [0, 0, Rb, 0], [0, 0, r, 0])));
def("7", N, () => U(rect(0, DG - H, N, DG), rect(N - S, 0, N, DG)));
def("8", N, () => U(frame(0, 0, N, DG * 0.55, [0, 0, Rb, 0], [0, 0, r, 0]), frame(15, DG * 0.55 - H, N - 15, DG, [R * 0.8, 0, 0, 0], [r, 0, 0, 0])));
def("9", N, () => U(frame(0, DG * 0.44, N, DG, [R, 0, 0, 0], [r, 0, 0, 0]), frame(0, 0, N, DG, [0, 0, R, 0], [0, 0, r, 0], "lt")));

// --- interpunkcja ---
def(" ", 230, () => []);
def(".", S, () => rect(0, 0, S, S));
def(",", S, () => U(rect(0, 0, S, S), poly([[0, 1], [S, 1], [S - 50, -120], [-30, -120]])));
def(":", S, () => U(rect(0, 0, S, S), rect(0, X - S, S, X)));
def(";", S, () => U(g[","].shape(), rect(0, X - S, S, X)));
def("!", S, () => U(rect(0, 0, S, S), rect(0, S + 80, S, C)));
def("?", 400, () => U(frame(0, C * 0.42, 400, C, [R * 0.8, 0, Rb, 0], [r, 0, r, 0], "lb"), rect(200 - S / 2, S + 80, 200 + S / 2, C * 0.42 + H), rect(200 - S / 2, 0, 200 + S / 2, S)));
def("-", 280, () => rect(0, X / 2 - H / 2, 280, X / 2 + H / 2));
def("–", 440, () => rect(0, X / 2 - H / 2, 440, X / 2 + H / 2));
def("—", 800, () => rect(0, X / 2 - H / 2, 800, X / 2 + H / 2));
def("'", S, () => rect(0, C - 220, S, C));
def("’", S, () => poly([[20, C], [S + 20, C], [S - 30, C - 230], [-30, C - 230]]));
def("‘", S, () => g["’"].shape());
def('"', 2 * S + 60, () => U(rect(0, C - 220, S, C), rect(S + 60, C - 220, 2 * S + 60, C)));
def("”", 2 * S + 60, () => U(g["’"].shape(), shift(g["’"].shape(), S + 60)));
def("“", 2 * S + 60, () => g["”"].shape());
def("„", 2 * S + 60, () => shift(g["”"].shape(), 0, -C + 110));
def("(", 220, () => frame(0, -150, 220, C + 60, [R * 0.7, 0, 0, R * 0.7], [r, 0, 0, r], "r", S, H));
def(")", 220, () => frame(0, -150, 220, C + 60, [0, R * 0.7, R * 0.7, 0], [0, r, r, 0], "l", S, H));
def("/", 360, () => diag(60, -90, 300, C + 50, 120));
def("&", 520, () => U(g["8"].shape(), rect(N - 30, 0, 520, H)));
def("·", S, () => rect(0, X / 2 - S / 2, S, X / 2 + S / 2));
def("+", 420, () => U(rect(0, X / 2 - H / 2, 420, X / 2 + H / 2), rect(210 - S / 2, X / 2 - 170, 210 + S / 2, X / 2 + 170)));
def("%", 620, () => U(frame(0, C - 290, 230, C, 0, 0, "", 80, 80), frame(390, 0, 620, 290, 0, 0, "", 80, 80), diag(120, 0, 500, C, 110)));
def("…", 3 * S + 120, () => U(rect(0, 0, S, S), rect(S + 60, 0, 2 * S + 60, S), rect(2 * S + 120, 0, 3 * S + 120, S)));
def("#", 540, () => U(rect(0, 170, 540, 170 + H), rect(0, 420, 540, 420 + H), rect(120, 0, 120 + S, C - 80), rect(540 - 120 - S, 0, 540 - 120, C - 80)));

// ---------- składanie ----------
const glyphs = [new opentype.Glyph({ name: ".notdef", unicode: 0, advanceWidth: 500, path: new opentype.Path() })];
for (const [ch, { adv, shape }] of Object.entries(g)) {
  const p = new opentype.Path();
  let geom = norm(shape());
  geom = geom.length ? pc.union(geom) : geom;
  for (const polygon of geom)
    for (const ring of polygon) {
      const pts = ring.slice(0, -1).map(([x, y]) => [Math.round(x + SB + SLANT * y), Math.round(y)]);
      const clean = pts.filter((pt, i) => {
        const prev = pts[(i - 1 + pts.length) % pts.length];
        return pt[0] !== prev[0] || pt[1] !== prev[1];
      });
      if (clean.length < 3) continue;
      p.moveTo(...clean[0]);
      for (const pt of clean.slice(1)) p.lineTo(...pt);
      p.close();
    }
  glyphs.push(
    new opentype.Glyph({
      name: "uni" + ch.codePointAt(0).toString(16).toUpperCase().padStart(4, "0"),
      unicode: ch.codePointAt(0),
      advanceWidth: Math.round(adv + 2 * SB),
      path: p,
    }),
  );
}
const font = new opentype.Font({
  familyName: "Turbo Liar Display",
  styleName: "Regular",
  unitsPerEm: 1000,
  ascender: 920,
  descender: -260,
  designer: "Bielsania",
  glyphs,
});
const out = process.argv[2] || path.join(__dirname, "TurboLiarDisplay.otf");
fs.writeFileSync(out, Buffer.from(font.toArrayBuffer()));
console.log("glyphs:", glyphs.length, "->", out, fs.statSync(out).size, "B");
