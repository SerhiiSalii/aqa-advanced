const averageGrade = 91;

switch (true) {
    case typeof averageGrade !== "number" || averageGrade < 0 || averageGrade > 100:
        console.log("Помилка: середній бал повинен бути числом від 0 до 100");
        break;
    case averageGrade < 60:
        console.log("Незадовільно");
        break;
    case averageGrade >= 60 && averageGrade <= 70:
        console.log("Задовільно");
        break;
    case averageGrade >= 71 && averageGrade <= 80:
        console.log("Добре");
        break;
    case averageGrade >= 81 && averageGrade <= 90:
        console.log("Дуже добре");
        break;
    case averageGrade >= 91 && averageGrade <= 100:
        console.log("Відмінно");
        break;
}