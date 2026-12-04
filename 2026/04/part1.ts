import { readFileSync } from 'fs';
console.time('Time');
let input = readFileSync('./input.txt', 'utf-8').split('\r\n').map(x => x.split(''));
let result = 0;

for (let i = 0; i < input.length; i++) {
    for (let l = 1; true; l++) {
        let possible: boolean = true;

        startLoop: for (let start = 0; start <= l; start++) {
            let expectedCharacter = '.';
          
            for (let current = start; current < input[i].length; current += l) {
                if (input[i][current] == '?') continue;

                if (expectedCharacter == '.') {
                    expectedCharacter = input[i][current];
                } else {
                    if (input[i][current] != expectedCharacter) {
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
}

console.log(result);
console.timeEnd('Time');