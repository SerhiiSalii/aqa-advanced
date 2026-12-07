const numbersList = [1,10,14,2,4,5,43,34];

const newArray = Array.from(numbersList);
newArray.sort((x, y) => (x - y));

console.log(numbersList)
console.log(newArray)
