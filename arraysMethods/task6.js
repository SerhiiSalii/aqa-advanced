const numbersList = [1,10,14,2,4,5,43,34];

const newArray = Array.from(numbersList).concat([100]);
newArray.sort((x, y) => (x - y));

console.log(numbersList)
console.log(newArray)
