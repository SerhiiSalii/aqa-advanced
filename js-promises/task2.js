function getTodo() {
    return fetch("https://jsonplaceholder.typicode.com/todos/1")
        .then(response => response.json())
}

const todo = getTodo();

function getUser() {
    return fetch("https://jsonplaceholder.typicode.com/users/1")
        .then(response => response.json())
}

const user = getUser();

const getResult = Promise.all([todo, user])

getResult
    .then(([todoData, userData]) => {
        console.log("Todo:", todoData);
        console.log("User:", userData);
    })
    .catch(error => console.error("Error:", error))


const raceResult = Promise.race([todo, user])
raceResult
    .then(result => {
        console.log("Race Result:", result);
    })
    .catch(error => console.error("Error:", error));