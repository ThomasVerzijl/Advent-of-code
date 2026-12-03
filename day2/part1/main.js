fetch("./input.txt")
  .then((response) => response.text())
  .then((data) => makearray(data));

const order = ["r", "o", "y", "g", "b", "v"];
let current_pos = order.indexOf("r") + 1;
let distance = 0;
function makearray(data) {
  let array = data.split("");
  count(array);
}

function count(array) {
  for (let i = 0; i < array.length; i++) {
    let target_letter = array[i];
    let target_pos = order.indexOf(target_letter) + 1;

    // console.log("current pos: " + current_pos);
    // console.log("target pos: " + target_pos);
    //count the diffrense

    if (target_pos < current_pos || target_pos === current_pos) {
      let added_dis = order.length - current_pos;
      console.log("C: " + current_pos);
      console.log("T: " + target_pos);
      console.log("A" + added_dis);
      added_dis = added_dis + target_pos;
      console.log("added dis after " + added_dis);
      distance = distance + added_dis;
    } else {
      distance = distance + target_pos - current_pos;
    }

    current_pos = target_pos;
  }
  console.log("final distance: " + distance);
}
