

let lahan = [
  ["subur", "kering", "subur", "subur"],
  ["kering", "subur", "kering", "kering"],
  ["subur", "subur", "subur", "kering"],
  ["tandus", "kering", "kering", "tandus"]
];

let cuaca = {
  suhu: 25,
  kelembapan: 60,
  angin: 10
};

for (let i = 0; i < lahan.length; i++) {
  let jumlahSubur = lahan[i].filter(petak => petak === "subur").length;
  if (jumlahSubur < lahan[i].length / 2) {
    lahan[i] = lahan[i].map(() => "kering");
  }
}

let totalSubur = 0;
for (let i = 0; i < lahan.length; i++) {
  for (let j = 0; j < lahan[i].length; j++) {
    if (lahan[i][j] === "subur") totalSubur++;
  }
}

let cocokTanam = (cuaca.suhu >= 20 && cuaca.suhu <= 30) &&
                 (cuaca.kelembapan > 50) &&
                 (cuaca.angin < 15);

console.log(`Total petak subur: ${totalSubur}`);
console.log(`Total petak yang ditanami: ${totalSubur}`);

if (!cocokTanam) {
  console.log("Cuaca tidak cocok untuk bercocok tanam");
} else {
  console.log("Cuaca cocok untuk bercocok tanam");
}
