fetch("./input.txt")
  .then((response) => response.text())
  .then((data) => makearray(data));

const order = { r: 0, o: 0, y: 0, g: 0, b: 0, v: 0 };
const order_keys = Object.keys(order);
let current_pos = order_keys.indexOf("r") + 1;
let distance = 0;

function makearray(data) {
  let array = data.trim().split("");
  count(array);
}

function count(array) {
  for (let i = 0; i < array.length; i++) {
    let letter = array[i];
    order[letter]++;
  }
  console.log("counts: " + JSON.stringify(order));
  biggestStep();
}

function biggestStep() {
  current_pos = order_keys.indexOf("r") + 1;
  distance = order["r"] * 6;
  order["r"] = 0;

  console.log("after r -> pos: " + current_pos + ", distance: " + distance);

  let total_moves = 0;
  for (let i = 0; i < order_keys.length; i++) {
    total_moves = total_moves + order[order_keys[i]];
  }

  for (let step = 0; step < total_moves; step++) {
    let best_letter = null;
    let best_pos = 0;
    let best_dis = -1;

    for (let j = 0; j < order_keys.length; j++) {
      let check_letter = order_keys[j];

      if (order[check_letter] > 0) {
        let target_pos = order_keys.indexOf(check_letter) + 1;
        let added_dis = 0;

        if (target_pos < current_pos || target_pos === current_pos) {
          added_dis = order_keys.length - current_pos + target_pos;
        } else {
          added_dis = target_pos - current_pos;
        }

        if (added_dis > best_dis) {
          best_dis = added_dis;
          best_letter = check_letter;
          best_pos = target_pos;
        }
      }
    }

    distance = distance + best_dis;
    current_pos = best_pos;
    order[best_letter]--;
    console.log(
      "picked " +
        best_letter +
        " (+" +
        best_dis +
        ") -> pos: " +
        current_pos +
        ", total: " +
        distance,
    );
  }

  console.log("final distance: " + distance);
}
