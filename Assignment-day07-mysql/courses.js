const mysql = require('mysql2/promise')
const dotenv=require('dotenv')
dotenv.config()

            const db =  mysql.createPool({
                host: process.env.DB_HOST,
                user: process.env.DB_USER,
                password: process.env.DB_PASSWORD,
                database: process.env.DB_NAME,
                port: Number(process.env.DB_PORT),
                connectionLimit: 10,
                allowPublicKeyRetrieval: true
            })

            async function getAllCourses()
            {
              try{
                const [rows]=await db.execute("select * from courses")
                return rows;
              } catch(err)
              {
                console.log("Error",err.message);
              } 
            }

            getAllCourses().then((courses) => {
    console.log(courses);
});

async function getCoursesById(course_id)
{
    try{
        const[rows]=await db.execute("select * from courses where course_id=?",[course_id])
        return rows[0]||null;
    }catch(err)
    {
        console.log("Error",err.message);
    }
}
getCoursesById(1).then((courses)=>
{
    console.log(courses);
});

async function createCourse(course_name, description, startDate, endDate, totalPlannedHours) {
    try {
        const [result] = await db.execute(
            `INSERT INTO courses
            (course_name, description, start_date, end_date, total_planned_hours)
            VALUES (?, ?, ?, ?, ?)`,
            [course_name, description, startDate, endDate, totalPlannedHours]
        );

        return result.affectedRows;

    } catch (err) {
        console.log("Error:", err.message);
    }
}
createCourse(
    "MERN Stack",
    "Full Stack Web Development",
    "2026-12-25",
    "2027-06-25",
    500
).then((courseId) => {
    console.log("New Course ID:", courseId);
});

async function updateCourse(course_id, course_name, description,start_date, end_date, total_planned_hours)
{
    try{
        const [result]= await db.execute("update courses SET course_name=?,description=?,start_date=?,end_date=?,total_planned_hours=? where course_id=?",[course_name, description,start_date, end_date, total_planned_hours,course_id])
    return result.affectedRows;
    }catch(err)
    {
        console.log("ERROR",err.message);
    }
    
}  
updateCourse(
    1,
    "MERN Stack",
    "Full Stack Development with React and Node.js",
    "2026-12-25",
    "2027-06-25",
    600
).then((result) => {
    console.log("Rows Updated:", result);
});


async function updateCourseStatus(course_id, status) 
{
    try{
        const [result]= await db.execute("update courses SET status=? where course_id=?",[status,course_id])
        return result.affectedRows;
    }catch(err)
    {
        console.log("ERROR",err.message);
    }
}
updateCourseStatus(1, "ongoing").then((result) => {
    console.log("Rows Updated:", result);
});

async function deleteCourse(course_id) {
    try{
        const [result] = await db.execute("delete from courses where course_id=?",[course_id])
        return result.affectedRows;
    }catch(err)
    {
        console.log("ERROR",err.message);
    }
}
deleteCourse(1).then((result)=>
{
    console.log("Rows Deleted:",result);
})

async function getCoursesByStatus(status) 
{
    try{
    const [rows]= await db.execute("select * from courses where status=?",[status])
    return rows;
    }catch(err)
    {
        console.log("ERROR",err.message);
    }
}
getCoursesByStatus("pending").then((courses) => {
    console.log("Courses by Status:", courses);
});