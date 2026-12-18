const student = [
    {
        id: 1,
        name: "Rahul Patil",
        email: "rahul@gmail.com",
        course: "MERN Stack",
        marks: 85,
        city: "Pune",
        isActive: true, 
    },
    {
        id: 2,
        name: "Priya Sharma",
        email: "Priya@gmail.com",
        course: "JAVA",
        marks: 92,
        city: "Mumbai",
        isActive: true,
    },
    {
         id: 3,
        name: "Amit Deshmukh",
        email: "Amit@gmail.com",
        course: "Python",
        marks: 68,
        city: "Pune",
        isActive: false,

    },
    {
     id: 4,
     name: "Sneha Joshi",
     email: "sneha@gmail.com",
     course: "MERN Stack",
     marks: 75,
     city: "Nashik",   
     isActive: true, 
    },
    {
     id: 6,
     name: "Neha Pawar",
     email: "neha@gmail.com",
     course: "Python",
     marks: 88,
     city: "Pune",
     isActive: true,
    },
];

console.log("all student record:");
console.log(student);

console.log("student name, email and course");
const studentDetalis = student.map(student => {
    return {
        name: student.name,
        email: student.email,
        course: student.course
    };
});
console.log(studentDetalis);

console.log("3.MERN Stack student");
const mernstudent = student.filter(student => {
    return student.course ==="MERN Stack";
});
console.log(mernstudent);

console.log("4. Student Scoring More Than 75");

const passedStudent = student.filter(student => {
    return student.marks > 75;
});
console.log(passedStudent);


console.log("5. Student With ID 3");

const student1 = student.find(function(student) {
    return student.id === 3;
});
console.log(student1);

// 6. Sort students by marks in descending order
console.log("6. Student Sorted By Marks");

const sortedStudent = [...student].sort((a, b) => {
    return b.marks - a.marks;
});

console.log(sortedStudent);

// 7. Display all student names in uppercase
console.log("7. Student Names In Uppercase");

const upperNames = student.map(student => {
    return student.name.toUpperCase();
});

console.log(upperNames);