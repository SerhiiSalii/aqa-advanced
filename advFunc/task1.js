function handleNum(num, callbackEven, callbackOdd) {
    if (num % 2 === 0) {
        callbackEven(num);
    } else {
        callbackOdd(num);
    }
}


function handleEven(num) {
    console.log(num + " is even");
}

function handleOdd(num) {
    console.log(num + " is odd");
}


handleNum(4, handleEven, handleOdd);
handleNum(7, handleEven, handleOdd);
handleNum(0, handleEven, handleOdd);
handleNum(10, handleEven, handleOdd);
handleNum(15, handleEven, handleOdd);