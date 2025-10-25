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

// Afișează elementele unui array în ordine inversă:

let culoriUnu = ["roșu", "verde", "albastru", "galben"];
for (let i = culoriUnu.length - 1; i >= 0; i--) {
  console.log(culori[i]);
}

// Verifică dacă un array este gol:

let arrayGol = [];
if (arrayGol.length === 0) {
  console.log("Array-ul este gol");
} else {
  console.log("Array-ul nu este gol");
}

// Găsește indexul unui element în array:

let animale = ["câine", "pisică", "iepure"];
let index = animale.indexOf("pisică");
console.log(`Indicele pisicii este: ${index}`);

// Scoate un element din array după index:

let number = [10, 20, 30, 40];
number.splice(2, 1);
console.log(number);

// Copiază un array într-un alt array:

let original = [1, 2, 3];
let copia = [...original];
console.log(copia);

// Transformă un array de string-uri în array de numere:

let stringuri = ["5", "10", "15"];
let numberOne = stringuri.map((str) => parseInt(str));
console.log(numberOne);

// Filtrează elementele pare dintr-un array:

let numberUnu = [1, 2, 3, 4, 5, 6];
let pare = numberUnu.filter((num) => num % 2 === 0);
console.log(pare);
