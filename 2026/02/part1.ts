import { readFileSync } from 'fs';
console.time('Time');
let input = readFileSync('./input.txt', 'utf-8').split('');
let result = 0;

let pattern = 'roygbv'.split('');

let pos = 0;
let roundCount = 0;

for (let i = 0; i < input.length; i++) {
    do {
        pos++;

        if (pos == pattern.length) {
            roundCount++;
            pos = 0;
        }

    } while (pattern[pos] != input[i]);
}

result = roundCount * pattern.length + pos;
console.log(result);
console.timeEnd('Time');