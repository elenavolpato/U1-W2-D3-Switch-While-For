/* const animals = ["cat", "dog", "elephant", "bear", "horse", 58, "lion"];

function capitalizeArray(array) {
  const capitalizedArray = [];
  for (let i = 0; i < array.length; i++) {
    const item = array[i];
    let capitalizedWord;

    if (typeof item === "string") {
      const firstLetter = item.charAt(0).toUpperCase();
      capitalizedWord = firstLetter + item.slice(1);
    } else {
      console.log(`Element in position ${i} is not a string`);
      capitalizedWord = item;
    }

    capitalizedArray.push(capitalizedWord);
  }

  return capitalizedArray;
}

console.log(capitalizeArray(animals));
 */

const starWarsCharacters = [
  {
    name: "Luke Skywalker",
    height: 172,
    mass: 277,
    hair_color: "blond",
    skin_color: "fair",
    eye_color: "blue",
    birth_year: "19BBY",
    gender: "male",
  },
  {
    name: "C-3PO",
    height: 167,
    mass: 75,
    hair_color: "n/a",
    skin_color: "gold",
    eye_color: "yellow",
    birth_year: "112BBY",
    gender: "n/a",
  },
  {
    name: "R2-D2",
    height: 96,
    mass: 32,
    hair_color: "n/a",
    skin_color: "white, blue",
    eye_color: "red",
    birth_year: "33BBY",
    gender: "n/a",
  },
  {
    name: "Darth Vader",
    height: 202,
    mass: 136,
    hair_color: "none",
    skin_color: "white",
    eye_color: "yellow",
    birth_year: "41.9BBY",
    gender: "male",
  },
  {
    name: "Leia Organa",
    height: 150,
    mass: 549,
    hair_color: "brown",
    skin_color: "light",
    eye_color: "brown",
    birth_year: "19BBY",
    gender: "female",
  },
  {
    name: "Owen Lars",
    height: 178,
    mass: 120,
    hair_color: "brown, grey",
    skin_color: "light",
    eye_color: "blue",
    birth_year: "52BBY",
    gender: "male",
  },
  {
    name: "Beru Whitesun lars",
    height: 165,
    mass: 75,
    hair_color: "brown",
    skin_color: "light",
    eye_color: "blue",
    birth_year: "47BBY",
    gender: "female",
  },
  {
    name: "R5-D4",
    height: 97,
    mass: 32,
    hair_color: "n/a",
    skin_color: "white, red",
    eye_color: "red",
    birth_year: "unknown",
    gender: "n/a",
  },
  {
    name: "Biggs Darklighter",
    height: 183,
    mass: 84,
    hair_color: "black",
    skin_color: "light",
    eye_color: "brown",
    birth_year: "24BBY",
    gender: "male",
  },
  {
    name: "Obi-Wan Kenobi",
    height: 182,
    mass: 77,
    hair_color: "auburn, white",
    skin_color: "fair",
    eye_color: "blue-gray",
    birth_year: "57BBY",
    gender: "male",
  },
];

/* ESERCIZIO 1
  Crea una variabile chiamata "charactersNames" e assegnale un array vuoto
*/

const charactersNames = [];

/* ESERCIZIO 2
  Utilizzando un ciclo for, cicla l'array "starWarsCharacters".
  Dovrai accedere alla proprietà "name" di ogni oggetto in esso contenuto, e inserirla nell'array "charactersNames" creato precedentemente.
  Come risultato dovresti ottenere qualcosa di simile: ["Luke Skywalker", "C-3PO", "R2-D2", etc..]
*/

for (let i = 0; i < starWarsCharacters.length; i++) {
  charactersNames.push(starWarsCharacters[i].name);
}
console.log("<----- ESERCIZIO 2 ------ >");
console.log(charactersNames);

/* ESERCIZIO 3
  Seguendo i passaggi precedenti crea un nuovo array chiamato "femaleCharacters" e inserisci al suo interno tutti gli oggetti femminili.
*/

const femaleCharacters = [];

for (let i = 0; i < starWarsCharacters.length; i++) {
  let characterGender = starWarsCharacters[i].gender;
  if (characterGender === "female") {
    femaleCharacters.push(starWarsCharacters[i]);
  }
}
console.log("<----- ESERCIZIO 3 ------ >");
console.log(femaleCharacters);

/* ESERCIZIO 4
  Crea un oggetto "eyeColor" che abbia le seguenti proprietà: blue, yellow, brown, red, blue-gray.
  Ad ognuna di queste proprietà assegna come valore un array vuoto.
*/

const eyeColor = {
  blue: [],
  yellow: [],
  brown: [],
  red: [],
  blueGray: [],
};

/* ESERCIZIO 5
  Utilizza uno switch statement per inserire uno ad uno gli oggetti dei personaggi di "starWarsCharacters" negli array relativi al colore degli occhi precedentemente creati.
  Ogni personaggio dovrà finire nell'array corrispondente al suo colore degli occhi (al valore della sua proprietà "eye_color").
*/

for (let j = 0; j < starWarsCharacters.length; j++) {
  let characterEyeColor = starWarsCharacters[j].eye_color;
  let characterName = starWarsCharacters[j].name;

  switch (characterEyeColor) {
    case "blue-gray":
      eyeColor.blueGray.push(characterName);
      break;
    case "blue":
      eyeColor.blue.push(characterName);
      break;
    case "yellow":
      eyeColor.yellow.push(characterName);
      break;
    case "brown":
      eyeColor.brown.push(characterName);
      break;
    case "red":
      eyeColor.red.push(characterName);
      break;
  }
}
console.log("<---- ESERCIZIO 5 ---->");
console.log(eyeColor);

/* ESERCIZIO 6
  Usa un while loop per calcolare la massa totale dell'equipaggio. Salvala in una variabile chiamata "crewMass".
*/
let crewMass = 0;

let k = 0;
while (k < starWarsCharacters.length) {
  crewMass += starWarsCharacters[k].mass;
  k++;
}

console.log("<---- ESERCIZIO 6 ---->");
console.log(crewMass);

/* ESERCIZIO 7
  Crea uno if/else statement per rivelare la tipologia di carico, utilizzando la massa totale, di un'ipotetica astronave contenente i personaggi dell'array "starWarsCharacters".

  Se la massa è inferiore a 500 stampa in console: "Ship is under loaded"
  Se la massa è superiore a 500 e inferiore a 700 stampa in console: "Ship is half loaded"
  Se la massa è superiore a 700 e inferiore a 900 stampa in console: "Warning: Load is over 700"
  Se la massa è superiore a 900 e inferiore a 1000 stampa in console: "Critical Load: Over 900"
  Se la massa è superiore a 1000 stampa in console: "DANGER! OVERLOAD ALERT: escape from ship now!"

  Una volta fatto, modifica la massa di qualche elemento dell'equipaggio e vedi se riesci ad ottenere un messaggio diverso.
*/

console.log("<---- ESERCIZIO 7 ---->");
if (crewMass < 500) {
  console.log("Ship is under loaded");
} else if (crewMass >= 500 && crewMass < 700) {
  console.log("Ship is half loaded");
} else if (crewMass >= 700 && crewMass < 900) {
  console.log("Ship is half loaded");
} else if (crewMass >= 900 && crewMass < 1000) {
  console.log("Warning: Load is over 700");
} else {
  console.log("DANGER! OVERLOAD ALERT: escape from ship now!");
}

/* ESERCIZIO 8
  Usa un for loop per cambiare il valore della proprietà "gender" di alcuni personaggi dal valore "n/a" a "robot" (Tip: puoi effettuare la riassegnazione del valore corrispondente o creare un nuovo array)
*/

let robotCharacters = [];
for (let m = 0; m < starWarsCharacters.length; m++) {
  if (starWarsCharacters[m].gender === "n/a") {
    starWarsCharacters[m].gender = "robot";
    robotCharacters.push(starWarsCharacters[m]);
  }
}

console.log("<---- ESERCIZIO 8 ---->");
console.log(robotCharacters);

/* --EXTRA-- ESERCIZIO 9
  Utilizzando gli elementi presenti nell'array "femaleCharacters" rimuovi dall'array "charactersNames" le stringhe corrispondenti a personaggi con lo stesso nome.
  Una volta fatto crea un console.log per controllare la proprietà length di "charactersNames" prima e dopo l'operazione.
*/
const maleCharactersNames = Object.assign(charactersNames);

femaleCharacters.forEach((femaleCharacter) => {
  for (let j = 0; j < charactersNames.length; j++) {
    if (femaleCharacter.name === charactersNames[j]) {
      maleCharactersNames.splice(j, 1);
    }
  }
});

console.log("<---- ESERCIZIO 9 ---->");
console.log(maleCharactersNames, maleCharactersNames.length);

/* --EXTRA-- ESERCIZIO 10
  Crea una funzionalità che selezioni un elemento casuale dall'array "starWarsCharacters" e ne stampi in console le proprietà in modo discorsivo (a tuo piacimento).
*/

function randomCharacter(obj) {
  const randomNumber = Math.floor(Math.random() * 11);
  console.log(randomNumber, obj[randomNumber]);
}

console.log("<---- ESERCIZIO 10 ---->");
console.log(randomCharacter(starWarsCharacters));
