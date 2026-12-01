import { readFileSync } from 'fs';
console.time('Time');
let input = readFileSync('./input.txt', 'utf-8').split('\r\n').map(x => parseInt(x));
let result = 1;

let count = new Map<number, number>();

for (let i = 0; i < input.length; i++) {
    if (count.has(input[i])) {
        count.set(input[i], count.get(input[i]) + 1);
    } else {
        count.set(input[i], 1);
    }
}

for (let i = 0; i < 3; i++) {
    let maxCounter = 0;
    let maxIndex = 0;

    for (let [index, counter] of count) {
        if (counter > maxCounter) {
            maxCounter = counter;
            maxIndex = index;
        }
    }

    result *= maxIndex;
    count.set(maxIndex, 0);
}

console.log(result);
console.timeEnd('Time');