import { readFileSync } from 'fs';
console.time('Time');
let input = readFileSync('./input.txt', 'utf-8').split('\r\n').map(x => x.split(''));
let result = 0;

for (let y = 0; y < input.length; y++) {
    for (let x = 0; x < input[y].length; x++) {
        if (input[y][x] == '#') {
            for (let x1 = x + 1; x1 < input[y].length; x1++) {
                if (input[y][x1] == '#') {
                    for (let y1 = y + 1; y1 < input.length; y1++) {
                        if (input[y1][x] == '#' && input[y1][x1] == '#' && y1 - y == x1 - x) result++;
                    }
                }
            }
        }
    }
}

console.log(result);
console.timeEnd('Time');