class RequestTodo {
    async getTodo() {
        try {
            const response = await fetch("https://jsonplaceholder.typicode.com/todos/1");
            const todoData = await response.json();
            return todoData; 
        }
        catch (error) {
            console.error("Error fetching todo:", error);
            throw error;
        }
    }
}

class RequestUser {
    async getUser() {
        try {
            const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
            const userData = await response.json();
            return userData; 
        }
        catch (error) {
            console.error("Error fetching user:", error);
            throw error;
        }
    }
}

const requestTodoInstance = new RequestTodo();
const requestUserInstance = new RequestUser();

const requestTodo = requestTodoInstance.getTodo();
const requestUser = requestUserInstance.getUser();

const allPromise = Promise.all([requestTodo, requestUser]);
const racePromise = Promise.race([requestTodo, requestUser]);

const getRace = await racePromise;
console.log("Race Result:", getRace);

const getResults = await allPromise;
console.log("All Results:", getResults);