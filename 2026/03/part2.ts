import { readFileSync } from 'fs';
console.time('Time');
let input = readFileSync('./input.txt', 'utf-8').split('\r\n').map(x => x.split(''));
let result = 0;

for (let y1 = 0; y1 < input.length; y1++) {
    for (let x1 = 0; x1 < input[y1].length; x1++) {
        if (input[y1][x1] == '#') {
            for (let x2 = x1 + 1; x2 < input[y1].length; x2++) {
                for (let y2 = y1; y2 < input.length; y2++) {
                    if (input[y2][x2] == '#') {
                        let y3 = y1 + (x2 - x1);
                        let x3 = x1 - (y2 - y1);
                        let y4 = y2 + (x2 - x1);
                        let x4 = x2 - (y2 - y1);

                        if (y3 >= 0 && y3 < input.length && y4 >= 0 && y4 < input.length && x3 >= 0 && x3 < input[0].length && x4 >= 0 && x4 < input[0].length && input[y3][x3] == '#' && input[y4][x4] == '#') result++;
                    }
                }
            }
        }
    }
}

console.log(result);
console.timeEnd('Time');