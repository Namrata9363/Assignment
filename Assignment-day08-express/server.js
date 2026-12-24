const express = require('express');
const db = require('./db');

const app = express();

app.use(express.json());

app.get("/users",async(req,res)=>{
    try{
        const sql = "select * from users"
    const [rows]= await db.execute(sql)
    res.json(rows);
    }catch(err)
    {
        res.status(500).json({
            message: err.message
        });
    }
     
});

app.get("/users/:id",async(req,res)=>{
    try{
        const id = req.params.id;
        const sql = "select * from users where user_id=?"
        const [rows]=await db.execute(sql,[id]);
        res.json(rows);
    }catch(err){
        res.status(500).json({
            message:err.message
        })
    }
})

app.get("/test", (req, res) => {
    res.send("Test route working");
});


app.get("/users/email/:email",async(req,res)=>{
    try{
        const email = req.params.email
        const sql="select * from users where email=?";
        const [rows]=await db.execute(sql,[email]);
        res.json(rows);
    }catch(err){
        res.status(500).json({
            message:err.message
        })
    }  
})

app.post("/users/",async(req,res)=>
{
    
        const sql = "Insert into users( name,email,password,phone,designation,role,status ) VALUES(?,?,?,?,?,?,?)"
        const{name,email,password,phone,designation,role,status}=req.body
        const[result]=await db.execute(sql,[name,email,password,phone,designation,role,status])
        if(result.affectedRows===1)
        
            res.send("Inserted successfully")
        else

            res.send("Not inserted")
})
// Update user
app.put("/users/:userId", async (req, res) => {

    const userId = req.params.userId;

    const { name, phone, designation } = req.body;

    const sql = `UPDATE users
    SET name=?, phone=?, designation=?
    WHERE user_id=?`;

    const [result] = await db.execute(sql, [
        name,
        phone,
        designation,
        userId
    ]);

    res.json(result.affectedRows);
});

app.patch("/users/:userId/status", async (req, res) => {

    const userId = req.params.userId;
    const { status } = req.body;

    const sql = "UPDATE users SET status=? WHERE user_id=?";

    const [result] = await db.execute(sql, [status, userId]);

    res.json(result.affectedRows);
});

// Delete user
app.delete("/users/:userId", async (req, res) => {

    const userId = req.params.userId;

    const sql = "DELETE FROM users WHERE user_id=?";

    const [result] = await db.execute(sql, [userId]);

    res.json(result.affectedRows);
});

//course
// Get all courses
app.get("/courses", async (req, res) => {

    const sql = "SELECT * FROM courses";

    const [rows] = await db.execute(sql);

    res.json(rows);
});

// Get course by ID
app.get("/courses/:courseId", async (req, res) => {

    const courseId = req.params.courseId;

    const sql = "SELECT * FROM courses WHERE course_id=?";

    const [rows] = await db.execute(sql, [courseId]);

    res.json(rows[0] || null);
});

// Create new course
app.post("/courses", async (req, res) => {

    const {
        courseName,
        description,
        startDate,
        endDate,
        totalPlannedHours
    } = req.body;

    const sql = `INSERT INTO courses
    (course_name, description, start_date, end_date, total_planned_hours)
    VALUES (?, ?, ?, ?, ?)`;

    const [result] = await db.execute(sql, [
        courseName,
        description,
        startDate,
        endDate,
        totalPlannedHours
    ]);

    res.json(result.insertId);
});

// Update course
app.put("/courses/:courseId", async (req, res) => {

    const courseId = req.params.courseId;

    const {
        courseName,
        description,
        startDate,
        endDate,
        totalPlannedHours
    } = req.body;

    const sql = `UPDATE courses
    SET course_name=?,
        description=?,
        start_date=?,
        end_date=?,
        total_planned_hours=?
    WHERE course_id=?`;

    const [result] = await db.execute(sql, [
        courseName,
        description,
        startDate,
        endDate,
        totalPlannedHours,
        courseId
    ]);

    res.json(result.affectedRows);
});
// Update course status
app.patch("/courses/:courseId/status", async (req, res) => {

    const courseId = req.params.courseId;

    const { status } = req.body;

    const sql = "UPDATE courses SET status=? WHERE course_id=?";

    const [result] = await db.execute(sql, [status, courseId]);

    res.json(result.affectedRows);
});

app.delete("/courses/:courseId", async (req, res) => {

    const courseId = req.params.courseId;

    const sql = "DELETE FROM courses WHERE course_id=?";

    const [result] = await db.execute(sql, [courseId]);

    res.json(result.affectedRows);
});

app.get("/courses/status/:status", async (req, res) => {

    const status = req.params.status;

    const sql = "SELECT * FROM courses WHERE status=?";

    const [rows] = await db.execute(sql, [status]);

    res.json(rows);
});

//modules
app.get("/modules", async (req, res) => {

    const sql = "SELECT * FROM modules";

    const [rows] = await db.execute(sql);

    res.json(rows);
});

app.get("/modules/:moduleId", async (req, res) => {

    const moduleId = req.params.moduleId;

    const sql = "SELECT * FROM modules WHERE module_id=?";

    const [rows] = await db.execute(sql, [moduleId]);

    res.json(rows[0] || null);
});

app.get("/modules/course/:courseId", async (req, res) => {

    const courseId = req.params.courseId;

    const sql = "SELECT * FROM modules WHERE course_id=?";

    const [rows] = await db.execute(sql, [courseId]);

    res.json(rows);
});

app.post("/modules", async (req, res) => {

    const { moduleId, courseId, moduleName, description, plannedHours } = req.body;

    const sql = `INSERT INTO modules
    (module_id, course_id, module_name, description, planned_hours)
    VALUES (?, ?, ?, ?, ?)`;

    const [result] = await db.execute(sql, [
        moduleId,
        courseId,
        moduleName,
        description,
        plannedHours
    ]);

    res.json(result.affectedRows);
});

app.put("/modules/:moduleId", async (req, res) => {

    const moduleId = req.params.moduleId;

    const { moduleName, description, plannedHours } = req.body;

    const sql = `UPDATE modules
    SET module_name=?, description=?, planned_hours=?
    WHERE module_id=?`;

    const [result] = await db.execute(sql, [
        moduleName,
        description,
        plannedHours,
        moduleId
    ]);

    res.json(result.affectedRows);
});

app.patch("/modules/:moduleId/status", async (req, res) => {

    const moduleId = req.params.moduleId;

    const { status } = req.body;

    const sql = "UPDATE modules SET status=? WHERE module_id=?";

    const [result] = await db.execute(sql, [status, moduleId]);

    res.json(result.affectedRows);
});

app.delete("/modules/:moduleId", async (req, res) => {

    const moduleId = req.params.moduleId;

    const sql = "DELETE FROM modules WHERE module_id=?";

    const [result] = await db.execute(sql, [moduleId]);

    res.json(result.affectedRows);
});
app.listen(5000,(err)=>{
    console.log("server started on port 5000");
}
)