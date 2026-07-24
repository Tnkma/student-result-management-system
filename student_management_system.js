// Array of student objects
const students = [
    {
        id: 1,
        name: "John",
        age: 20,
        department: "Computer Science",
        scores: [70, 85, 90]
    },
    {
        id: 2,
        name: "Mary",
        age: 19,
        department: "Software Engineering",
        scores: [45, 50, 40]
    },
    {
        id: 3,
        name: "David",
        age: 21,
        department: "Information Technology",
        scores: [88, 92, 95]
    },
    {
        id: 4,
        name: "Grace",
        age: 22,
        department: "Cyber Security",
        scores: [60, 75, 70]
    },
    {
        id: 5,
        name: "Sarah",
        age: 20,
        department: "Computer Engineering",
        scores: [35, 40, 45]
    }
];

// Function to calculate average score
function calculateAverage(scores) {
    let total = 0;

    for (let i = 0; i < scores.length; i++) {
        total += scores[i];
    }

    return total / scores.length;
}

// Task 1: Display All Students
console.log("========== ALL STUDENTS ==========");

for (let i = 0; i < students.length; i++) {
    console.log(
        `ID: ${students[i].id}, Name: ${students[i].name}, Department: ${students[i].department}`
    );
}

// Task 2: Calculate Average Score
console.log("\n========== AVERAGE SCORES ==========");

for (let i = 0; i < students.length; i++) {
    const average = calculateAverage(students[i].scores);

    console.log(
        `${students[i].name} - Average Score: ${average.toFixed(2)}`
    );
}

// Task 3: Determine Pass or Fail
console.log("\n========== PASS OR FAIL ==========");

for (let i = 0; i < students.length; i++) {
    const average = calculateAverage(students[i].scores);

    if (average >= 50) {
        console.log(`${students[i].name} - PASS`);
    } else {
        console.log(`${students[i].name} - FAIL`);
    }
}

// Task 4: Find the Best Student
let bestStudent = students[0];
let highestAverage = calculateAverage(students[0].scores);

for (let i = 1; i < students.length; i++) {
    const average = calculateAverage(students[i].scores);

    if (average > highestAverage) {
        highestAverage = average;
        bestStudent = students[i];
    }
}

console.log("\n========== BEST STUDENT ==========");
console.log(`Name: ${bestStudent.name}`);
console.log(`Average Score: ${highestAverage.toFixed(2)}`);