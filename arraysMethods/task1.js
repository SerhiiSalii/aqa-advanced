const numbers = [2, -5, 0, 7, -3, 0, 10, -8];

const positiveCount = []
const negativeCount = []
const zeroCount = []


function sortNums(array) {
    for (number of array) {
        if (typeof number !== "number") {
            console.log("It`s not a number")
        } else if (number === 0) {
            zeroCount.push(number)
        } else if (number > 0) {
            positiveCount.push(number)
        } else {
            negativeCount.push(number)
        }
    }
    console.log(`Кількість позитивних чисел: ${positiveCount.length}`)
    console.log(`Кількість негативних чисел: ${negativeCount.length}`)
    console.log(`Кількість нульових чисел: ${zeroCount.length}`)
}


sortNums(numbers)
