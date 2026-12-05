const inputs = ["1->9", 7, 9, "*5", "bksp", "*9", "oct", "/3", "0->4"];

const uniqueAnswers = new Set([0]);
const queue = [0];

for (let i = 0; i < queue.length; i++) {
  for (const button of inputs) {
    const result = pressButtonLimited(button, queue[i]);

    if (!uniqueAnswers.has(result)) {
      uniqueAnswers.add(result);
      queue.push(result);
    }
  }
}

let sum = 0;
for (const value of uniqueAnswers) sum += value;

console.log(sum);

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

function pressButtonLimited(button, x) {
  const result = pressButton(button, x);
  return result > 9999 ? x : result;
}
