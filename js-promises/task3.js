async function getTodo() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/todos/1");
        const todoData = await response.json();
        return todoData;
    } catch (error) {
        console.error("Error fetching todo:", error);
        throw error;
    }
}


async function getUser() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
        const userData = await response.json();
        return userData;
    } catch (error) {
        console.error("Error fetching user:", error);
        throw error;
    }
}

const getResults = await Promise.all([getTodo(), getUser()]);

console.log(getResults); 

const getRace = await Promise.race([getTodo(), getUser()]);
console.log(getRace);