

let papan = [
  [".", ".", ".", ".", ".", ".", ".", "."],
  [".", ".", ".", ".", ".", ".", ".", "."],
  [".", ".", ".", ".", ".", ".", ".", "."],
  [".", ".", ".", "R", ".", ".", ".", "."],
  [".", ".", ".", ".", ".", ".", ".", "."],
  [".", ".", ".", ".", "K", ".", ".", "."],
  [".", ".", ".", ".", ".", ".", ".", "."],
  [".", ".", ".", ".", ".", ".", ".", "."]
];

let posK, posR;

for (let i = 0; i < 8; i++) {
  for (let j = 0; j < 8; j++) {
    if (papan[i][j] === "K") posK = [i, j];
    if (papan[i][j] === "R") posR = [i, j];
  }
}

let [kI, kJ] = posK;
let [rI, rJ] = posR;
let skak = false;

if (kI === rI) {
  let min = Math.min(kJ, rJ);
  let max = Math.max(kJ, rJ);
  skak = papan[kI].slice(min + 1, max).every(cell => cell === ".");
}

if (kJ === rJ) {
  let min = Math.min(kI, rI);
  let max = Math.max(kI, rI);
  let jalur = [];
  for (let x = min + 1; x < max; x++) jalur.push(papan[x][kJ]);
  skak = jalur.every(cell => cell === ".");
}

console.log(skak ? "SKAK!" : "Aman");
