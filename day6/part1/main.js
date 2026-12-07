fetch("./input.txt")
  .then((response) => response.text())
  .then((data) => {
    const rows = makeArray(data);
    solve(rows);
  });

function makeArray(data) {
  return data
    .trim()
    .split(/\r?\n/)
    .map((line) => {
      const [idText, neighborsText] = line.split("-");
      const neighbors = neighborsText.split(",").map(Number);
      return [Number(idText), ...neighbors];
    });
}
function solve(rows) {
  const connections = Object.create(null);

  function connect(from, to) {
    if (!connections[from]) connections[from] = new Set();
    connections[from].add(to);
  }

  for (const [id, ...neighbors] of rows) {
    for (const neighbor of neighbors) {
      connect(id, neighbor);
      connect(neighbor, id);
    }
  }

  const ids = Object.keys(connections).map(Number);
  let centerID = null;
  let smallestMaximumDistance = Infinity;

  for (let i = 0; i < ids.length; i++) {
    const startID = ids[i];
    const distances = Object.create(null);
    distances[startID] = 0;

    const queue = [startID];
    for (let j = 0; j < queue.length; j++) {
      const currentID = queue[j];

      for (const neighbor of connections[currentID]) {
        if (distances[neighbor] === undefined) {
          distances[neighbor] = distances[currentID] + 1;
          queue.push(neighbor);
        }
      }
    }

    let maximumDistance = 0;
    for (let j = 0; j < ids.length; j++) {
      const distance = distances[ids[j]];

      if (distance === undefined) {
        throw new Error("The light connections are not all connected.");
      }

      if (distance > maximumDistance) maximumDistance = distance;
    }

    if (maximumDistance < smallestMaximumDistance) {
      smallestMaximumDistance = maximumDistance;
      centerID = startID;
    }
  }

  console.log("Center " + centerID);
}
