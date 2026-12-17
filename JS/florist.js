let roose = 8;
let lily = 10;
let tulip = 2;

let rooseQuantity = 70;
let lilyQuantity = 50;
let tulipQuantity = 120;

const rooseValue = roose * rooseQuantity;
const lilyValue = lily * lilyQuantity;
const tulipValue = tulip * tulipQuantity;

const total = rooseValue + lilyValue + tulipValue;

console.log(`Rose - unit price: ${roose}`, `quantity: ${rooseQuantity}`, `value: ${rooseValue}`);
console.log(`Lily – unit price: ${lily}`, `quantity: ${lilyQuantity}`, `value: ${lilyValue}`);
console.log(`Tulip – unit price: ${tulip}`, `quantity: ${tulipQuantity}`, `value: ${tulipValue}`);
console.log(`Total: ${total}`);