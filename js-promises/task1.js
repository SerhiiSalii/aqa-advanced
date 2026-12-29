function exampleFunction(text, milliseconds) {
    setTimeout(() => {
        console.log(text);
    }, milliseconds);
}


exampleFunction("Hello after 2 seconds", 2000);