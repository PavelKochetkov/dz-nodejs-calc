import { EventEmitter } from 'node:events';
import { addition } from './add.js';
import { subtract } from './subtract.js';
import { multiply } from './multiply.js';
import { division } from './division.js';

const caclEmitter = new EventEmitter();
const data = process.argv;
const num1 = Number(data[2]);
const num2 = Number(data[3]);
const operation = data[4];

if (Number.isNaN(num1) || Number.isNaN(num2)) {
  console.log('Invalid numbers');
  process.exit(1);
}

caclEmitter.on('add', (num1, num2) => {
    console.log(addition(num1, num2));
});

caclEmitter.on('sub', (num1, num2) => {
    console.log(subtract(num1, num2));
});

caclEmitter.on('mul', (num1, num2) => {
    console.log(multiply(num1, num2));
});

caclEmitter.on('div', (num1, num2) => {
    console.log(division(num1, num2));
});

try {
      switch (operation) {
        case 'add':
          caclEmitter.emit('add', num1, num2);
          break;
        case 'sub':
          caclEmitter.emit('sub', num1, num2);
          break;
        case 'mul':
          caclEmitter.emit('mul', num1, num2);
          break;
        case 'div':
          caclEmitter.emit('div', num1, num2);
          break;
        default:
          console.log('Invalid operation');
          process.exit(1);
      }
    } catch (error) {
        console.log(error.message);
        process.exit(1);
    }
