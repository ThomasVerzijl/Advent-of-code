const inputs = ["1->9", 7, 9, "*5", "bksp", "*9", "oct", "/3", "0->4"];

//check all the possible inputs with at most 3 inputs and put them in 2d array
const combinations = [];
for (let i = 0; i < inputs.length; i++) {
  combinations.push([inputs[i]]);
  for (let j = 0; j < inputs.length; j++) {
    combinations.push([inputs[i], inputs[j]]);
    for (let k = 0; k < inputs.length; k++) {
      combinations.push([inputs[i], inputs[j], inputs[k]]);
    }
  }
}
console.log(combinations.length);
let uniqueAnswers = new Set([0]);
for (let i = 0; i < combinations.length; i++) {
  let waarde = 0;
  for (let j = 0; j < combinations[i].length; j++) {
    waarde = pressButton(combinations[i][j], waarde);
    //make array that only that only stores unique asnwers
    uniqueAnswers.add(waarde);
  }
  let sum = 0;
  for (const answer of uniqueAnswers) sum += answer;
  console.log(sum);
}
function pressButton(button, x) {
  if (typeof button === "string" && button.includes("->")) {
    const [from, to] = button.split("->");
    return Number(x.toString().split(from).join(to));
  }
  if (button === 7) {
    if (x === 0) {
      return 7;
    } else {
      return Number(String(x) + String(button));
    }
  }
  if (button === 9) {
    if (x === 0) {
      return 9;
    } else {
      return Number(String(x) + String(button));
    }
  }
  if (button === "*5") {
    return x * 5;
  }
  if (button === "*9") {
    return x * 9;
  }
  if (button === "bksp") {
    return Math.floor(x / 10);
  }
  if (button === "oct") {
    return Number(x.toString(8));
  }
  if (button === "/3") {
    return Math.floor(x / 3);
  }
  throw new Error("Unknown button: " + button);
}
