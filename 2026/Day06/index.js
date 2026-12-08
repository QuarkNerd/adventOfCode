const input = require(`fs`).readFileSync(`input`).toString`utf8`;

let nodes = new Set([...input.matchAll(/\d+/g)].map(Number));
const map = {};

for (let line of input.split(/\r?\n/)) {
  const nodes = [...line.matchAll(/\d+/g).map(Number)];
  const from = nodes[0];
  const tos = nodes.slice(1);

  if (!map[from]) {
    map[from] = [];
  }

  for (let to of tos) {
    map[from].push(to);

    if (!map[to]) {
      map[to] = [];
    }

    map[to].push(from);
  }
}

let perimeter = Object.entries(map)
  .filter(([from, tos]) => tos.length < 4)
  .map(([from, tos]) => from);
const corner = perimeter.find((i) => map[i].length === 2);

while (nodes.size > 1) {
  perimeter.forEach((a) => nodes.delete(a));
  perimeter = perimeter.flatMap((i) => map[i]).filter((i) => nodes.has(i));
}
console.log("Part One:", [...nodes]);

const edgeOne = getEdge(map[corner][0], map);
const edgeTwo = getEdge(map[corner][1], map);

const coorOne = coorForEdges(1, edgeOne, edgeTwo);
const coorTwo = coorForEdges(2, edgeOne, edgeTwo);
const coorThree = coorForEdges(3, edgeOne, edgeTwo);
const coor2026 = coorForEdges(2026, edgeOne, edgeTwo);


const nodeOne = {
  x: 47,
  y: 30,
  distanceSq: (coorOne.x - coor2026.x) ** 2 + (coorOne.y - coor2026.y) ** 2,
};

const nodeTwo = {
  x: 29,
  y: 59,
  distanceSq: (coorTwo.x - coor2026.x) ** 2 + (coorTwo.y - coor2026.y) ** 2,
};

const nodeThree = {
  x: 56,
  y: 35,
  distanceSq: (coorThree.x - coor2026.x) ** 2 + (coorThree.y - coor2026.y) **2,
};

const x = (C(nodeOne, nodeTwo)*B(nodeTwo, nodeThree) - C(nodeTwo, nodeThree)*B(nodeOne, nodeTwo))/(A(nodeOne, nodeTwo)*B(nodeTwo, nodeThree) - A(nodeTwo, nodeThree)*B(nodeOne, nodeTwo));
const y = -(C(nodeOne, nodeTwo)*A(nodeTwo, nodeThree) - C(nodeTwo, nodeThree)*A(nodeOne, nodeTwo))/(A(nodeOne, nodeTwo)*B(nodeTwo, nodeThree) - A(nodeTwo, nodeThree)*B(nodeOne, nodeTwo));

console.log(x+","+y)

function coorForEdges(node, edgeOne, edgeTwo) {
  let visited = new Set();
  let distance = 0;
  let distanceOne = -1;
  let distanceTwo = -1;
  let current = new Set([node]);

  while (distanceOne === -1 || distanceTwo === -1) {
    distance += 1;
    visited = visited.union(current);
    current = new Set(
      [...current].flatMap((i) => map[i]).filter((i) => !visited.has(i)),
    );

    if (current.intersection(edgeOne).size > 0 && distanceOne === -1) {
      distanceOne = distance;
    }

    if (current.intersection(edgeTwo).size > 0 && distanceTwo === -1) {
      distanceTwo = distance;
    }
  }

  return { x: distanceOne, y: distanceTwo };
}

function getEdge(node, map) {
  let edge = new Set();
  let current = new Set([node]);

  while (current.size) {
    edge = edge.union(current);
    current = new Set(
      [...current]
        .flatMap((i) => map[i])
        .filter((i) => map[i].length === 3 && !edge.has(i)),
    );
  }

  return edge;
}

// Manually determined triagngulation formulae
function A(left, right) {
  return -2 * left.x + 2 * right.x;
}

function B(left, right) {
  return -2 * left.y + 2 * right.y;
}

function C(left, right) {
    return left.distanceSq - right.distanceSq - left.x**2 + right.x**2 - left.y**2 + right.y**2;
}
