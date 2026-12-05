import { readFileSync } from 'fs';
console.time('Time');
let input = readFileSync('./input.txt', 'utf-8').split(' ');
let result = 0;

class Button {
    type: string;
    num: number;
    num2: number;
}

let buttons: Button[] = [];

for (let i = 0; i < input.length; i++) {
    if (input[i] == '[bksp]') {
        buttons.push({ type: 'bksp', num: 0, num2: 0 });
    } else if (input[i] == '[oct]') {
        buttons.push({ type: 'oct', num: 0, num2: 0 });
    } else if (input[i].charAt(1) == '*') {
        buttons.push({ type: '*', num: parseInt(input[i].charAt(2)), num2: 0 });
    } else if (input[i].charAt(1) == '/') {
        buttons.push({ type: '/', num: parseInt(input[i].charAt(2)), num2: 0 });
    } else if (input[i].charAt(2) == '-') {
        buttons.push({ type: '->', num: parseInt(input[i].charAt(1)), num2: parseInt(input[i].charAt(4)) });
    } else {
        buttons.push({ type: 'num', num: parseInt(input[i].charAt(1)), num2: 0 });
    }
}

let reachable = new Set<number>();
let toCheck: number[] = [0];

while (toCheck.length != 0) {
    let currentToCheck = toCheck.shift();

    for (let b = 0; b < buttons.length; b++) {
        let newToCheck = pressButton(buttons[b], currentToCheck);

        if (!reachable.has(newToCheck)) {
            result += newToCheck;
            toCheck.push(newToCheck);
            reachable.add(newToCheck);
        }
    }
}

console.log(result);

function pressButton(button: Button, currentNum: number): number {
    if (button.type == 'num') {
        if (currentNum == 0) return button.num;
        let res = parseInt(currentNum.toString() + button.num.toString());
        return res >= 10000 ? currentNum : res;
    } else if (button.type == '*') {
        let res = currentNum * button.num;
        return res >= 10000 ? currentNum : res;
    } else if (button.type == '/') {
        let res = Math.floor(currentNum / button.num);
        return res >= 10000 ? currentNum : res;
    } else if (button.type == '->') {
        let res = parseInt(currentNum.toString().replace(new RegExp(button.num.toString(), 'g'), button.num2.toString()));
        return res >= 10000 ? currentNum : res;
    } else if (button.type == 'oct') {
        let res = parseInt(currentNum.toString(8));
        return res >= 10000 ? currentNum : res;
    } else if (button.type == 'bksp') {
        if (currentNum < 10) return 0;
        let res = Math.floor(currentNum / 10);
        return res >= 10000 ? currentNum : res;
    }
}

console.timeEnd('Time');