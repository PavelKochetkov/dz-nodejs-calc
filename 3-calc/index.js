import { addition } from './add.js';
import { subtract } from './subtract.js';
import { multiply } from './multiply.js';
import { division } from './division.js';

const data = process.argv;
const num1 = Number(data[2]);
const num2 = Number(data[3]);
const operation = data[4];

if (Number.isNaN(num1) || Number.isNaN(num2)) {
  console.log('Invalid numbers');
} else {
    try {
      switch (operation) {
        case 'add':
          console.log(addition(num1, num2));
          break;
        case 'sub':
          console.log(subtract(num1, num2));
          break;
        case 'mul':
          console.log(multiply(num1, num2));
          break;
        case 'div':
          console.log(division(num1, num2));
          break;
        default:
          console.log('Invalid operation');
      }
    } catch (error) {
        console.log(error.message);
      }
};