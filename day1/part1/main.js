fetch("./input.txt")
  .then((response) => response.text())
  .then((data) => myDisplayer(data));

function myDisplayer(text) {
  let array = text.trim().split(/\r?\n/);
  const count = {};
  console.log(array);
  array.forEach(function (x) {
    count[x] = (count[x] || 0) + 1;
  });
  document.getElementById("data").innerHTML = count;
  console.log(count);
  console.log(Object.entries(count));
  let a = Object.entries(count);
  a.sort(compareSecondColumn);
  function compareSecondColumn(a, b) {
    if (a[1] === b[1]) {
      return 0;
    } else {
      return a[1] < b[1] ? -1 : 1;
    }
  }
  console.log(a);
  const result = a[a.length - 1][0] * a[a.length - 2][0];
  console.log(result);
  let highnumb1 = a[a.length - 1][0];
  let highnumb2 = a[a.length - 2][0];
  let highnumb3 = a[a.length - 3][0];

  const highanswer = highnumb1 * highnumb2 * highnumb3;
  console.log("high" + highanswer);

  let lownumb1 = a[0][0];
  console.log(lownumb1);
  let lownumb2 = a[1][0];
  let lownumb3 = a[2][0];

  const lowanswer = lownumb1 * lownumb2 * lownumb3;
  console.log("low" + lowanswer);
}
