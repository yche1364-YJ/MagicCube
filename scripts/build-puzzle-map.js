// Builds the "27 Puzzles" data for dev/index.html from the game itself.
// Run after changing levels or entrances:  node scripts/build-puzzle-map.js
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.resolve(__dirname, "..");
const game = fs.readFileSync(path.join(root, "index.html"), "utf8");
const grab = (re, what) => { const m = game.match(re); if (!m) throw new Error(what + " not found in index.html"); return m[1]; };
const evalExpr = src => vm.runInNewContext("(" + src + ")");

// ---- entrances: face + (u,v) on that face, one per outer piece
const plan = evalExpr(grab(/const ENTRANCE_PLAN=(\[[^\]]*\])/, "ENTRANCE_PLAN"));
const FACE = { // same axes as the game's FACES table
  U: { n: [0, 1, 0], u: [1, 0, 0], v: [0, 0, -1] }, D: { n: [0, -1, 0], u: [1, 0, 0], v: [0, 0, 1] },
  F: { n: [0, 0, 1], u: [1, 0, 0], v: [0, 1, 0] }, B: { n: [0, 0, -1], u: [-1, 0, 0], v: [0, 1, 0] },
  R: { n: [1, 0, 0], u: [0, 0, -1], v: [0, 1, 0] }, L: { n: [-1, 0, 0], u: [0, 0, 1], v: [0, 1, 0] } };
const COLOR = { U: "white", B: "blue", L: "orange", D: "yellow", R: "pink", F: "green" };
const entrances = plan.map(key => {
  const f = key[0], [cu, cv] = key.slice(1).split(",").map(Number), F = FACE[f];
  const pos = [0, 1, 2].map(i => F.n[i] + F.u[i] * cu + F.v[i] * cv);
  return { key, face: f, color: COLOR[f], pos, center: cu === 0 && cv === 0 };
});

// ---- level catalogue per colour
const white = evalExpr(grab(/const WHITE_LEVELS=(\[[\s\S]*?\}\]);/, "WHITE_LEVELS").replace(/\n/g, " ")).map((l, i) => ({
  name: `Sudoku ${i + 1}`,
  rule: `6×6 Sudoku, then cross the floor in groups of ${l.groupSize} that total ${l.targetSum}. ` +
        `${l.controlled.length} locked number${l.controlled.length > 1 ? "s" : ""} (from ${[...new Set(l.controlled.map(x => x.source))].join(" + ")}).` }));
const engineSrc = grab(/SOLAR ENGINE[^\n]*\n([\s\S]*?)\/\* ===== END SOLAR ENGINE/, "solar engine");
const box = { globalThis: {} }; vm.runInNewContext(engineSrc, box);
const orange = box.globalThis.SolarEngine.levels.map(l => ({ name: l.name, rule: l.lesson + ` (${l.mirrors.length} mirrors, ${l.receivers.length} receiver${l.receivers.length > 1 ? "s" : ""})` }));
const yp = evalExpr(grab(/const YP_LEVELS=(\{[\s\S]*?\]\});/, "YP_LEVELS"));
const YP_RULE = { hide: "The robot only sees red. Hide its teddy on a tile where he disappears under the red filter.",
  puppet: "Put the right everyday thing on the stool so the lamp casts the target shadow (a tent).",
  paint: "Change floor colours to copy the picture on the wall.", mix: "Stop on paint pads to mix the target colour.",
  light: "Switch coloured lamps so the crystal glows the target colour.", seq: "Watch the wall, then step on the colours in order.",
  latin: "Swap tiles so no colour repeats in a row or column.", shadow: "Turn and tip the block until its shadow matches.",
  push: "Push blocks into both outlines.", sorter: "Carry each shape to the hole it fits.",
  stroke: "Paint the wall's shape in one walk, no repeats.", net: "Pick the net that folds into a closed cube." };
const ypList = k => yp[k].map(l => ({ name: l.name, rule: (l.cfg && l.cfg.tip) || YP_RULE[l.g] || l.g }));
const blueRewards = evalExpr(grab(/blueOuter=blues\.filter\(e=>!isCenter\(e\)\),blueCenter=blues\.find\(isCenter\),rewards=(\[[^\]]*\])/, "blue rewards"));
const blue = blueRewards.map((v, i) => i % 2 === 0
  ? { name: `Sky ${v}`, rule: `Move until the stars line up into the number ${v}, then cross the glowing pieces to the door. Gives number ${v}.` }
  : { name: `Water ${v}`, rule: `Form the number ${v} with exactly +3 / −4 shells, then cross to the door. Gives number ${v}.` })
  .concat([{ name: "Deep Blue", rule: "Two numbers (4 and 6) hidden in one sky: find both, then cross to the door." }]);

const data = {
  generated: new Date().toISOString().slice(0, 10), entrances,
  levels: { white, blue, orange, yellow: ypList("yellow"), pink: ypList("pink") },
};

// ---- write into dev/index.html between markers
const devPath = path.join(root, "dev", "index.html");
let dev = fs.readFileSync(devPath, "utf8");
const A = "/*PUZZLE_DATA_START*/", B = "/*PUZZLE_DATA_END*/";
if (!dev.includes(A)) throw new Error("Markers not found in dev/index.html");
dev = dev.slice(0, dev.indexOf(A) + A.length) + JSON.stringify(data) + dev.slice(dev.indexOf(B));
fs.writeFileSync(devPath, dev);
console.log(`27 Puzzles data written: ${entrances.length} entrances, levels ` +
  Object.entries(data.levels).map(([k, v]) => `${k} ${v.length}`).join(", "));
