// Part 2 onplay, part one in excel

const input = require(`fs`).readFileSync(`input`).toString`utf8`
  .split(/\r?\n/)
  .join("");

let num = 2;
let found = false;

while (!found) {
  found = true;
  num++;
  loop: for (let start = 0; start < num; start++) {
    let code = input[start];

    for (let index = start + num; index < input.length; index += num) {
      let letter = input[index];
      if (code == "?") {
        code = letter;
      } else if (letter != code && letter != "?") {
        found = false;
        break loop;
      }
    }
  }
}

console.log(num);
