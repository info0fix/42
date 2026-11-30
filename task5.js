function getAverage(grades) {
    let total = 0;
    for (let i = 0; i < grades.length; i++) {
        total += grades[i];
    }
    return total / grades.length;
}

const getStatus = function (average) {
    if (average >= 4.5) {
        return "Отличник";
    }
    if (average >= 3.5) {
        return "Хорошист";
    }
    if (average >= 3) {
        return "Удовлетворительно";
    }
    return "Не успевает";
};

const grades = [5, 4, 5, 3, 4];
const average = getAverage(grades);
const status = getStatus(average);

console.log("Средняя оценка:", average);
console.log("Статус:", status);

console.log("Средняя оценка:", getAverage([5, 5, 5, 4]), "Статус:", getStatus(getAverage([5, 5, 5, 4])));
console.log("Средняя оценка:", getAverage([3, 3, 4, 3]), "Статус:", getStatus(getAverage([3, 3, 4, 3])));
console.log("Средняя оценка:", getAverage([2, 3, 2, 2]), "Статус:", getStatus(getAverage([2, 3, 2, 2])));