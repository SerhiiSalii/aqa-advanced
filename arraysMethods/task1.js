const numbers = [2, -5, 0, 7, -3, 0, 10, -8];

function sortNums(array) {
    let positiveCount = 0
    let negativeCount = 0
    let zeroCount = 0
    for (const number of array) {
        if (typeof number !== "number") {
            console.log("It`s not a number")
        } else if (number === 0) {
            zeroCount++
        } else if (number > 0) {
            positiveCount++
        } else {
            negativeCount++
        }
    }
    console.log(`Кількість позитивних чисел: ${positiveCount}`)
    console.log(`Кількість негативних чисел: ${negativeCount}`)
    console.log(`Кількість нульових чисел: ${zeroCount}`)
}


sortNums(numbers)
