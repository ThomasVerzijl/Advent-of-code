fetch("./input.txt")
  .then((response) => response.text())
  .then((data) => makearray(data));

let squares = 0;
let checkamount;
function makearray(data) {
  //each symbol is a vaulue each line break is a new row
  const grid = data
    .trim()
    .split("\n")
    .map((row) => row.split(""));
  count_square(grid);
}

function count_square(data) {
  //counting

  for (let i = 0; i < data.length; i++) {
    for (let j = 0; j < data[i].length; j++) {
      if (data[i][j] === "#") {
        if (data[i].length - j <= data.length - i) {
          checkamount = data[i].length - j;
        } else {
          checkamount = data.length - i;
        }
        for (let k1 = 0; k1 < checkamount; k1++) {
          //check for normal squares in other positions

          console.log("checking for square");
          if (k1 === 0) {
            continue;
          }
          //check for normal square
          if (
            data[i][j] === "#" &&
            data[i][j + k1] === "#" &&
            data[i + k1][j] === "#" &&
            data[i + k1][j + k1] === "#"
          ) {
            console.log("found normal square");
            squares = squares + 1;
          }
        }
        for (let downStep = 1; downStep <= j; downStep++) {
          for (let rightStep = 1; rightStep < data[i].length - j; rightStep++) {
            if (
              i + downStep + rightStep < data.length &&
              data[i + downStep][j + rightStep] === "#" &&
              data[i + rightStep][j - downStep] === "#" &&
              data[i + downStep + rightStep][j + rightStep - downStep] === "#"
            ) {
              console.log("found diagnol square");
              squares = squares + 1;
            }
          }
        }
      }
    }
  }
  console.log("S " + squares);
}
