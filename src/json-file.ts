import * as fs from "fs";
type Student = {
id: number;
name: string;
grade: number;
isActive: boolean;
};
const raw = fs.readFileSync("data/students.json", "utf-8");
const students: Student[] = JSON.parse(raw);
const topStudents = students.filter((s) => s.grade >= 3.0);
console.log("Top students:", topStudents);
const topJson = JSON.stringify(topStudents, null, 2);
fs.writeFileSync("data/top-students.json", topJson);
console.log("top-students.json written!");

/*1. What is the difference between a JavaScript object in a .ts/.js file and JSON in a .json file?

Answer:
JavaScript object = code.
JSON = data text.

2. Why is it better to use a specific type like Student instead of any when working with parsed JSON?

Answer:
Using Student gives safety and avoids errors; any hides mistakes.

3. What are the two main functions used to convert between JSON and JavaScript/TypeScript objects?

Answer:
JSON.parse() → converts JSON text → object
JSON.stringify() → converts object → JSON text*/