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

for (let a = 0; a < buttons.length; a++) {
    let displayA = 0;
    displayA = pressButton(buttons[a], displayA);

    if (!reachable.has(displayA)) {
        result += displayA;
        reachable.add(displayA);
    }

    for (let b = 0; b < buttons.length; b++) {
        let displayB = displayA;
        displayB = pressButton(buttons[b], displayB);

        if (!reachable.has(displayB)) {
            result += displayB;
            reachable.add(displayB);
        }

        for (let c = 0; c < buttons.length; c++) {
            let displayC = displayB;
            displayC = pressButton(buttons[c], displayC);

            if (!reachable.has(displayC)) {
                result += displayC;
                reachable.add(displayC);
            }
        }
    }
}

console.log(result);

function pressButton(button: Button, currentNum: number): number {
    if (button.type == 'num') {
        if (currentNum == 0) return button.num;
        return parseInt(currentNum.toString() + button.num.toString());
    } else if (button.type == '*') {
        return currentNum * button.num;
    } else if (button.type == '/') {
        return Math.floor(currentNum / button.num);
    } else if (button.type == '->') {
        return parseInt(currentNum.toString().replace(new RegExp(button.num.toString(), 'g'), button.num2.toString()));
    } else if (button.type == 'oct') {
        return parseInt(currentNum.toString(8));
    } else if (button.type == 'bksp') {
        if (currentNum < 10) return 0;
        return Math.floor(currentNum / 10);
    }
}

console.timeEnd('Time');