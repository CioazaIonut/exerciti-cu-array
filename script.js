// Afișează toate elementele unui array:

let culori = ["roșu", "verde", "albastru"];
for (let i = 0; i < culori.length; i++) {
  console.log(culori[i]);
}

// Adaugă un element la finalul unui array:

let numere = [1, 2, 3];
numere.push(4);
console.log(numere);

// Elimină ultimul element din array:

let numereUnu = [1, 2, 3, 4];
numere.pop();
console.log(numereUnu);

// Găsește un element într-un array:

let fructe = ["măr", "banană", "portocală"];
if (fructe.includes("banană")) {
  console.log("Banană se află în array");
} else {
  console.log("Banană nu se află în array");
}

// Creează un array cu numere și calculează suma elementelor:

let numereDoi = [5, 10, 15, 20];
let suma = 0;
for (let i = 0; i < numereDoi.length; i++) {
  suma += numereDoi[i];
}
console.log(`Suma numerelor este: ${suma}`);

// Crează un array de numere și
// verifică dacă un anumit număr există:

let numereTrei = [2, 4, 6, 8];
let cauta = 5;
if (numereTrei.includes(cauta)) {
  console.log(`${cauta} se află în array`);
} else {
  console.log(`${cauta} nu se află în array`);
}

// Înmulțește toate elementele unui array:
let numerePatru = [2, 3, 4];
let produs = 1;
for (let i = 0; i < numerePatru.length; i++) {
  produs *= numerePatru[i];
}
console.log(`Produsul elementelor este: ${produs}`);
