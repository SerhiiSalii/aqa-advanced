function recursiveFunc(num) {
    if (num <= 0) {
        console.log(num);
        return num;
    }
    console.log(num);
    return recursiveFunc(num - 1);
}


recursiveFunc(5);