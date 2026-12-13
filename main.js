const { grades } = require("./grades");
const { calculateAverage } = require("./average");
const { findTopStudent } = require("./topStudent");
const { filterFailed } = require("./failed");
const { addLetterGrade } = require("./letterGrade");

console.log("=== Анализ успеваемости ===");
console.log("1. Средний балл:", calculateAverage(grades));
console.log("2. Лучший студент:", findTopStudent(grades));
console.log("3. Должники:", filterFailed(grades, 60));
console.log("4. Буквенные оценки:");
console.table(addLetterGrade(grades));