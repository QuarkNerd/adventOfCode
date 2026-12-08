const input = require(`fs`).readFileSync(`input`).toString`utf8`
  .split(/\r?\n/);

let password = input[0].match(/\w+$/g)[0];
const initialSeedLength = password.length;
const start = input[1].match(/\d+$/g).map(Number)[0];
const length = input[2].match(/\d+$/g).map(Number)[0];

let i = 1;
while (password.length < start + length) {
    const toAdd = password.slice(i - 1, 2*i - 1);
    password = password + toAdd.split("").reverse().join("");
    i++;
}

console.log(password.slice(start - 1, start - 1 + length))

// 100000000000000 + 
// 123456781325437654

// input length ( 1,, 2 ,3) triangle numbers ..... target......  

// const partOne = Array.from({ length }, (value, index) => index + start).map(pos => getLetter(password, pos));
const partTwo = Array.from({ length }, (value, index) => index + start + 100000000000000).map(pos => getLetter(password, pos));
// console.log(partOne.join(""))
console.log(partTwo.join(""))

function getLetter(password, position) {
  if(position <= password.length) {
    return password[position - 1];
  }
  const adjustedPositon = position;

  const nish =(-1 + Math.sqrt(1 + 8 * (adjustedPositon - initialSeedLength)))/2;
  const n = nish % 1 == 0 ? nish - 1: Math.floor(nish)
  const prevLetter = initialSeedLength + n + 1 + (n+1)*(n+2)/2 - adjustedPositon;
  return getLetter(password, prevLetter);
}