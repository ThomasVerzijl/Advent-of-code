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
  let numb1 = a[a.length - 1][0];
  let numb2 = a[a.length - 2][0];
  let numb3 = a[a.length - 3][0];

  const answer = numb1 * numb2 * numb3;
  console.log(answer);
}
