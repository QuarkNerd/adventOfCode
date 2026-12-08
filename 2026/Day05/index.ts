// Part 2 onplay, part one in excel, also this is specific to input because it was quicker

const functions = [
  (input: number) => parseInt(("" + input).replaceAll("0", "2")),
  (input: number) => Math.floor(input / 10),
  (input: number) => input * 10 + 4,
  (input: number) => parseInt(input.toString(8)),
  (input: number) => parseInt(("" + input).replaceAll("1", "9")),
  (input: number) => Math.floor(input / 2),
  (input: number) => input * 8,
  (input: number) => input * 5,
  (input: number) => input * 10 + 9,
];

let explored: Set<number> = new Set();
let current: Set<number> = new Set([0]);

while (current.size) {
  const next: Set<number> = new Set();

  for (let num of current) {
    for (let func of functions) {
      const value = func(num);
      if (value < 10000 && !explored.has(value)) {
        next.add(value);
      }
    }
  }

  explored = explored.union(current);
  current = next;
}

console.log([...explored].reduce((a, b) => a + b, 0));
