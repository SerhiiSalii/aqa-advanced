function divide(numerator, denominator) {
    if (denominator === 0) {
        throw new Error ("Second number cannot be zero")
    }
    if (typeof numerator !== "number" || typeof denominator !== "number") {
        throw new Error ("You must put numbers in this func")
    }
    return numerator / denominator
}

try {
    console.log(divide(10, 0));
} catch (error) {
    console.error(error.message);
} finally {
    console.log("Work is done");
}

try {
    console.log(divide(10, "a"));
} catch (error) {
    console.error(error.message);
} finally {
    console.log("Work is done");
}

try {
    console.log(divide(10, 2));
} catch (error) {
    console.error(error.message);
} finally {
    console.log("Work is done");
}