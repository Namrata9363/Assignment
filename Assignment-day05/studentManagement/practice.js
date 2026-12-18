const students =[
    {
        id : 1,
        name : "Rohan patil",
        email: "Rohan@gmail.com",
        course: "Mern stack",
        marks: 85,
        city: "pune",
        isactive: true,
    },

    {
        id: 2,
        name: "Priya Sharma",
        email: "Priya@gmail.com",
        course: "Java",
        marks: 92,
        city: "mumbai",
        isactive: true,
    },

    {
        id: 3,
        name: "Amit Deshmukh",
        email: "Amit@gmail.com",
        course: "Python",
        marks: 68,
        city: "pune",
        isactive: false,
    },

    {
        id: 4,
        name: "Sneha Joshi",
        email: "Sneha@gmail.com",
        course: "Mern stack",
        marks: 75,
        city: "Nashik",
        isactive: true,
    },

    {
        id: 5,
        name: "Rohan Shinde",
        email: "Rohan@gmail.com",
        course: "Java",
        marks: 55,
        city: "Mumbai",
        isactive: true,
    },

    {
        id: 6,
        name: "Neha Pawar",
        email: "Neha@gmail.com",
        course: "Python",
        marks: 88,
        city: "Pune",
        isactive: true,
    },
];

students.forEach((student) => {
    console.log(student);
});


console.log("----- Student Names -----");

students.forEach((student) => {
    console.log(student.name);
});

console.log("==========================");

console.log("1. All Student Records");

students.forEach((student) => {
    console.log(student);
});
console.log("===========================");

students.map((e)=>{
    console.log(e.name)
    console.log(e.email)
    console.log(e.course)
    console.log(".........")
})
console.log("===========================");

students.filter((e)=> e.course === "Mern stack").forEach((e)=>{
    console.log(e)
})
console.log("==========================");

students.filter((e)=> e.marks >= 70).forEach((e)=>{
    console.log(e)
})
console.log("===============================");

const student =students.find((e)=> e.id === 3);
{
    console.log(student)
}
console.log("===============================");

students.sort((a,b)=> a.marks - b.marks).forEach((e)=>{
    console.log(e)
})
console.log("===============================");

students.map((e)=>console.log(e.name.toUpperCase())) 

console.log("===============================");
