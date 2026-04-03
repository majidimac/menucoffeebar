const { performance } = require('perf_hooks');

const count = 10000;
const number = 1234567.89;
const date = new Date();

console.log(`Running benchmark with ${count} iterations...`);

// Test toLocaleString
const start1 = performance.now();
for (let i = 0; i < count; i++) {
  number.toLocaleString('fa-IR');
}
const end1 = performance.now();
console.log(`number.toLocaleString('fa-IR'): ${(end1 - start1).toFixed(2)}ms`);

// Test Intl.NumberFormat
const formatter = new Intl.NumberFormat('fa-IR');
const start2 = performance.now();
for (let i = 0; i < count; i++) {
  formatter.format(number);
}
const end2 = performance.now();
console.log(`Intl.NumberFormat.format: ${(end2 - start2).toFixed(2)}ms`);

// Test toLocaleDateString
const start3 = performance.now();
for (let i = 0; i < count; i++) {
  date.toLocaleDateString('fa-IR');
}
const end3 = performance.now();
console.log(`date.toLocaleDateString('fa-IR'): ${(end3 - start3).toFixed(2)}ms`);

// Test Intl.DateTimeFormat
const dFormatter = new Intl.DateTimeFormat('fa-IR');
const start4 = performance.now();
for (let i = 0; i < count; i++) {
  dFormatter.format(date);
}
const end4 = performance.now();
console.log(`Intl.DateTimeFormat.format: ${(end4 - start4).toFixed(2)}ms`);

const numRatio = (end1 - start1) / (end2 - start2);
const dateRatio = (end3 - start3) / (end4 - start4);

console.log(`Number Format Improvement: ${numRatio.toFixed(1)}x faster`);
console.log(`Date Format Improvement: ${dateRatio.toFixed(1)}x faster`);
