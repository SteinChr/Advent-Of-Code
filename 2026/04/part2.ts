import { readFileSync } from 'fs';
console.time('Time');
let input = readFileSync('./input.txt', 'utf-8').split('\r\n').join('').split('');
let result = 0;

for (let l = 1; true; l++) {
    let possible: boolean = true;

    startLoop: for (let start = 0; start <= l; start++) {
        let expectedCharacter = '.';

        for (let current = start; current < input.length; current += l) {
            if (input[current] == '?') continue;

            if (expectedCharacter == '.') {
                expectedCharacter = input[current];
            } else {
                if (input[current] != expectedCharacter) {
                    possible = false;
                    break startLoop;
                }
            }
        }
    }

    if (possible) {
        result += l;
        break;
    }
}

console.log(result);
console.timeEnd('Time');