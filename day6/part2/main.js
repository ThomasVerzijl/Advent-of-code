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
  const sideLength = Math.sqrt(ids.length);

  const corners = ids.filter((id) => connections[id].size === 2);

  const cornerA = corners[0];
  const distancesFromA = getDistances(cornerA, connections);
  const cornerB = corners.find(
    (id) => id !== cornerA && distancesFromA[id] === sideLength - 1,
  );

  const distancesFromB = getDistances(cornerB, connections);
  const coordinates = Object.create(null);
  const lastCoordinate = sideLength - 1;

  for (const id of ids) {
    coordinates[id] = {
      x: (distancesFromA[id] - distancesFromB[id] + lastCoordinate) / 2,
      y: (distancesFromA[id] + distancesFromB[id] - lastCoordinate) / 2,
    };
  }

  const anchor1 = { x: 47, y: 30 };
  const anchor2 = { x: 29, y: 59 };
  const anchor3 = { x: 56, y: 35 };

  for (let swap = 0; swap < 2; swap++) {
    for (const xDirection of [-1, 1]) {
      for (const yDirection of [-1, 1]) {
        const firstPosition = orient(
          coordinates[1],
          swap,
          xDirection,
          yDirection,
          0,
          0,
        );
        const offsetX = anchor1.x - firstPosition.x;
        const offsetY = anchor1.y - firstPosition.y;
        const secondPosition = orient(
          coordinates[2],
          swap,
          xDirection,
          yDirection,
          offsetX,
          offsetY,
        );
        const thirdPosition = orient(
          coordinates[3],
          swap,
          xDirection,
          yDirection,
          offsetX,
          offsetY,
        );

        if (
          secondPosition.x === anchor2.x &&
          secondPosition.y === anchor2.y &&
          thirdPosition.x === anchor3.x &&
          thirdPosition.y === anchor3.y
        ) {
          const answer = orient(
            coordinates[2026],
            swap,
            xDirection,
            yDirection,
            offsetX,
            offsetY,
          );

          console.log("Answer: " + answer.x + "," + answer.y);
          return;
        }
      }
    }
  }
}

function getDistances(startID, connections) {
  const distances = Object.create(null);
  distances[startID] = 0;

  const queue = [startID];
  for (let i = 0; i < queue.length; i++) {
    const currentID = queue[i];

    for (const neighbor of connections[currentID]) {
      if (distances[neighbor] === undefined) {
        distances[neighbor] = distances[currentID] + 1;
        queue.push(neighbor);
      }
    }
  }

  return distances;
}

function orient(position, swap, xDirection, yDirection, offsetX, offsetY) {
  let x = position.x;
  let y = position.y;

  if (swap) {
    x = position.y;
    y = position.x;
  }

  return {
    x: offsetX + xDirection * x,
    y: offsetY + yDirection * y,
  };
}
