fetch("./input.txt")
  .then((response) => response.text())
  .then((data) => makearray(data));

const order = ["r", "o", "y", "g", "b", "v"];
let current_pos = order.indexOf("r") + 1;
let current_letter = order[current_pos - 1];
let distance = 0;
function makearray(data) {
  let array = data.split("");
  count(array, current_letter);
}

function count(array, current_letter) {
  for (let i = 0; i < array.length; i++) {
    if (array[i] === current_letter) {
      console.log("C: " + array[i]);
      distance = distance + 6;
      return;
    }
  }

  console.log(current_pos);
}
