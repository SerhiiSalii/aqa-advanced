const arrayNums = [10, 20, 30, 40, 50]; 
const newArray = arrayNums.reduce((acc, n) => acc + n, 0);

console.log(newArray)