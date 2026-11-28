function isAdult(age) {
    if (age >= 18) {
        return true;
    }
    return false;
}

const maxVerstappen = 25;
const kimiAntonelli = 15;

console.log(isAdult(maxVerstappen));
console.log(isAdult(kimiAntonelli));