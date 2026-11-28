// function declaration

function findAreaDeclaration (width, height) {
    if (typeof width !== "number" || typeof height !== "number" || width <= 0 || height <= 0) {
        return "Помилка: ширина та висота повинні бути числами більше нуля";
    }
    return width * height;
};

// function expression

const findAreaExpression = function (width, height) {
    if (typeof width !== "number" || typeof height !== "number" || width <= 0 || height <= 0) {
        return "Помилка: ширина та висота повинні бути числами більше нуля";
    }
    return width * height;
};

// arrow function

const findAreaArrow = (width, height) => {return width * height;};


const result1 = findAreaDeclaration(5, 10);
const result2 = findAreaExpression(6, 10);
const result3 = findAreaArrow(7, 10);
console.log(result1);
console.log(result2);
console.log(result3);
