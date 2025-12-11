type Student = {
id: number;
name: string;
grade: number;
isActive: boolean;
};
// Create at least 5 students as Sample Data
const students: Student[] = [
{ id: 1, name: "Ann", grade: 3.5, isActive: true },
{ id: 2, name: "Bob", grade: 2.7, isActive: false },
{ id: 3, name: "Lin", grade: 3.7, isActive: true },
{ id: 4, name: "Job", grade: 2.4, isActive: false },
{ id: 5, name: "Bill", grade: 3.9, isActive: true }
];
function getActiveStudents(students: Student[]): Student[] {
return students.filter((s) => s.isActive);
}
function calculateAverageGrade(students: Student[]): number {
if (students.length === 0) return 0;
const total = students.reduce((sum, s) => sum + s.grade, 0);
return total / students.length;
}
console.log("All students:", students);
console.log("Active students:", getActiveStudents(students));
console.log("Average grade:", calculateAverageGrade(students));

/*a. How filter is used in getActiveStudents:
=filter checks each student and keeps only the ones with isActive: true.*/

/*b. How reduce is used in calculateAverageGrade:
reduce adds all the students’ grades together to get a total, which is then used to calculate the average.*/

/*c. TypeScript error when removing isActive:
You get an error saying “Property 'isActive' is missing” because the object no longer matches the Student type.*/

/*i. Why this error is helpful:
It catches mistakes early so the code doesn’t break when running.*/