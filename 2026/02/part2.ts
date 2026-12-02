import { readFileSync } from 'fs';
console.time('Time');
let input = readFileSync('./input.txt', 'utf-8').split('');
let result = 0;

let letterCount = new Map<string, number>();

for (let i = 0; i < input.length; i++) {
    if (letterCount.has(input[i])) {
        letterCount.set(input[i], letterCount.get(input[i]) + 1);
    } else {
        letterCount.set(input[i], 1);
    }
}

let pattern = 'roygbv'.split('');
let maximizedPattern = 'rvbgyo'.split('');

let rearrangedInput = [];

for (let p = 0; p < maximizedPattern.length; p++) {
    for (let i = 0; i < letterCount.get(maximizedPattern[p]); i++) {
        rearrangedInput.push(maximizedPattern[p]);
    }
}

let pos = 0;
let roundCount = 0;

for (let i = 0; i < rearrangedInput.length; i++) {
    do {
        pos++;

        if (pos == pattern.length) {
            roundCount++;
            pos = 0;
        }

    } while (pattern[pos] != rearrangedInput[i]);
}

result = roundCount * pattern.length + pos;
console.log(result);
console.timeEnd('Time');