//let studentname = "Naveed";
//console.log(studentname);
//let studentage = 25;
//console.log(studentage);
//name:   "Naveed",
  //  age:    25,
    //city:   "Islamabad",
    //class:  "10th",

    let students = [
        {
            name: "Naveed",
            age: 25,
            city: "Islamabad",
            class: "10th",
            courses: [
                {
                    name: "Math",
                    teacher: "Mr. Khan",
                    marks: 85,
                },
                {
                    name: "English",
                    teacher: "Ms. Smith",
                    marks: 90,
                }
            ]
        },
        {
            name: "Ali",
            age: 22,
            city: "Lahore",
            class: "12th",
            courses: [
                {
                    name: "Math",
                    teacher: "Mr. Khan",
                    marks: 75,
                },
                {
                    name: "English",
                    teacher: "Ms. Smith",
                    marks: 80,
                }
            ]
        },
        {
            name: "Ahmed",
            age: 28,
            city: "Karachi",
            class: "Graduation",
            courses: [
                {
                    name: "Math",
                    teacher: "Mr. Khan",
                    marks: 85,
                },
                {
                    name: "English",
                    teacher: "Ms. Smith",
                    marks: 90,
                }
            ]
        }
    ];
    //console.log(students[0].courses[0].name, "taught by", students[0].courses[0].teacher, "with marks:", students[0].courses[0].marks);
    students.map(student => {
        console.log("Student:", student.name);
        student.courses.map(course => {
            console.log("Course:", course.name, "Teacher:", course.teacher, "Marks:", course.marks);
        });
    });
     
       
     let marks = 75;
        if (marks >= 90) {
            console.log("Grade A");
                }
        else if (marks >= 80) {
            console.log("Grade B");
                }
        else if (marks >= 70) {
            console.log("Grade C");
                }
        else  
            console.log("Fail");
    
        for (let i=0; i<10; i++){
            console.log("Hello World");
        }

        let i = 0;
        do {
            console.log("Hello");
            i++;
        } while (i < 10);
    {
        console.log("World");
        
    }
//Student Information

var name = "Hassan";
console.log("My name is :", name);

let age = 20;
console.log("I am", age, "years old");

const isStudent = true;
console.log("Student:", isStudent);

//Task2 Data Type Checker
//Data type String
var name = "Naveed";
console.log(typeof name, name);

//Data type Number
let Num = 27;
console.log(typeof Num, Num);

//Data type Boolean
const bool = true;
console.log(typeof bool, bool);

//Data type undefined
let a;
console.log(typeof a, a);

//Data type null
let b = null;
console.log(typeof b, b);

//Task 3: Simple Calculator
let num1 = 10;
let num2 = 5;
let sum = num1 + num2;
console.log("Addition: ", sum);
let sub = num1 - num2;
console.log("Subtraction: ", sub);
let mul = num1 * num2;
console.log("Multiplication: ", mul);
let div = num1 / num2;
console.log("Division: ", div);

//Part 2: Conditions
//Task 5: Even or Odd
let num = 50;
if (num % 2 === 0) {
    console.log(num, " is an even number");
}
else {
    console.log("This is an Odd Number");
}

//Task 6: Grade Checker
let marks1 = 59;
if (marks1 >= 90){
	console.log("Grade is A+");
}
else if(marks1 >= 80){
	console.log("Grade: B");
}
else if(marks1 >= 70){
	console.log("Grade: C");
}
else if(marks1 >= 60){
	console.log("Grade: D");
}
else{
	console.log("Fail");
}
//Task 7: Age Eligibility
let age1 = 17;
if(age1 >=18){
	console.log("You can Vote");
}
else{
	console.log("You cannot vote");
}
//let num2=10;
for(let i=1; i<11; i++){
	console.log(i);
}

let n = 5; // The number for which to generate the table
for (let i = 1; i <= 10; i++) {
  console.log(`${n} x ${i} = ${n * i}`); // Uses template literals for clean output
}