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
//Student Information
var name = "Naveed";
let age = 35;
const isStudent = true;
console.log(`My name is: ${name} and I am: ${age} year old. Student: ${isStudent}`);

//Task2 Data Type Checker
//Data type String
var name = "Naveed";
console.log("This is :", typeof name);

//Data type Number
let age1 = 35;
console.log("This is: ", typeof age1);

//Data type Boolean
const bool = true;
console.log("This is: ", typeof bool);

//Data type undefined
let a;
console.log("This is: ", typeof a);

//Data type null
let b=null;
console.log("This is: ", typeof b);

//Task 3: Simple Calculator
let num1 = 10;
let num2 = 5;

//Additon
let sum = num1 + num2;
console.log("Addition: ", sum);

//Subtraction
let subtraction = num1 - num2;
console.log("Subtraction:", subtraction);

//Multiplication
let multiplication = num1 * num2;
console.log("Multiplication:", multiplication);

//Division
let Division = num1 / num2;
console.log("Division:", Division);

//Task4 Temperature Converter
const C = 25;
const f = (C * 9 / 5) + 32;
console.log("Temperature in fahrenheit: ", f);


//Part 2: Conditions
//Task 5: Even or Odd
let Number1 = 17;
if (Number1 % 2 === 0){
console.log("This is an Even Number");
} else {
	console.log("This is an Odd Number");
}

//Task 6: Grade Checker
let marks = 59;
if (marks >= 90){
	console.log("Grade is A+");
}
else if(marks >= 80){
	console.log("Grade: B");
}
else if(marks >= 70){
	console.log("Grade: C");
}
else if(marks >= 60){
	console.log("Grade: D");
}
else{
	console.log("Fail");
}
//Task 7: Age Eligibility
let age2 = 17;
if(age2 >=18){
	console.log("You can Vote");
}
else{
	console.log("You cannot vote");
}
//let num2=10;
for(let i=1; i<11; i++){
	console.log(i);
}
//if(!isNaN(number)){
//	console.log('Multiplication table for ${number}:');
//}
let n = 5; // The number for which to generate the table
for (let i = 1; i <= 10; i++) {
  console.log(`${n} x ${i} = ${n * i}`); // Uses template literals for clean output
}
//Task1 Check Number
let numbr=0;
	if (numbr>0){
		console.log("Positive");
	}
	else if (numbr<0){
		console.log("Negative");
	}
	else {
		console.log("Zero");
	}

//Task2 Check the largest number
const number = [5, 10, 40, 90];
const maxNumber = Math.max(...number);
console.log("The largest number is: ", maxNumber);

//Task3 Simple login sytem
let correctUserName = "admin";
let correctPassword = "123";
if (correctUserName === "admin" && correctPassword === "1234"){
	console.log("Login Successful");
}else{
	console.log("Invalid Credentials");
}

//Task4 Calculate Electricity Bill
const units = 250;
const unitPrice1 = 10;
const unitPrice2 = 15;
const unitPrice3 = 20;
if(units<=100){
	console.log("Calculated Bill: ", units * unitPrice1);
}
else if (units<=200) {
	console.log("Total Bill: ", units * unitPrice2);
}
else{
	console.log("Total Bill:", units * unitPrice3);
}

//Task5 Print Even Numbers from 1-50
for(let j=1; j<50; j++){
if(j % 2 === 0)
	console.log("Even Numbers from 1-50 are: ", j);
}

//Task6 Print Even Numbers from 1-50
for(let k=20; k<=0; k--){
console.log(k);
}

//Task5	
	
	function myCSS() {
    document.getElementById("demo").innerHTML = "First Paragraph through JavaScript Command";
    document.getElementById("demo").style.fontSize = "25px";
    document.getElementById("demo").style.backgroundColor = "white";
	document.getElementById("demo").style.color = "blue";
	}
	
let students = [
	{
		name: "Naveed",
		age	: 35,
		Class: "BS(CS)",
		CourseDetails:{
			name : "Physics",
			CrHrs : 4,
			marks : 70}
	},
	{	name: "Waseem",
		age: 45,
		Class: "MS(CS)",
			name: "Chemistry",
			CrHrs: "3",
			marks: 80
		}
	]
	console.log(students[1].name);
let n = 5; // The number for which to generate the table
for (let i = 1; i <= 10; i++) {
  console.log(`${n} x ${i} = ${n * i}`); // Uses template literals for clean output

}
