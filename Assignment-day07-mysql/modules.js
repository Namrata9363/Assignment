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


    async function getAllModules() {
        try{
            const[rows]= await db.execute("select * from modules")
            return rows;
        }catch(err){
            console.log("ERROR",err.message);
        }
    }   
    getAllModules().then((modules)=>
    {
        console.log(modules);
    })   

    async function getModuleById(module_id){
        try{
            const[rows]= await db.execute("select * from modules where module_id=?",[module_id]);
            return rows[0]||null;
        }catch(err){
            console.log("ERROR",err.message);
        }
    }
    getModuleById(1).then((module)=>
    {
        console.log(module);
    })

    async function getModulesByCourse(course_id) {
        try{
            const[rows]=await db.execute("select * from modules where course_id=?",[course_id]);
            return rows;
        }catch(err)
        {
            console.log("Error",err.message);
        }     
    }
   getModulesByCourse(2).then((modules) => {
    console.log("Modules by Course:", modules);
});

 
async function createModule(module_id, course_id, module_name, description, planned_hours) {
    try {
        const [result] = await db.execute(
            "INSERT INTO modules (module_id, course_id, module_name, description, planned_hours) VALUES (?, ?, ?, ?, ?)",
            [module_id, course_id, module_name, description, planned_hours]
        );

        return result.affectedRows;

    } catch (err) {
        console.log("ERROR:", err.message);
    }
}
createModule(
    5,
    2,
    "React Advanced",
    "Advanced React concepts",
    60
).then((result) => {
    console.log("Rows Inserted:", result);
});

async function updateModule(module_id, module_name, description, planned_hours) {
    try {
        const [result] = await db.execute(
            "UPDATE modules SET module_name=?, description=?, planned_hours=? WHERE module_id=?",
            [module_name, description, planned_hours, module_id]
        );

        return result.affectedRows;

    } catch (err) {
        console.log("ERROR:", err.message);
    }
}
updateModule(1, "HTML Advanced", "Advanced HTML concepts", 35)
.then((result) => {
    console.log("Rows Updated:", result);
});

async function updateModuleStatus(module_id, status) {
    try{
        const[result]=await db.execute(
            "update modules SET status=? where module_id=?",[status,module_id]);
            return result.affectedRows;
        
    }catch(err){
        console.log("ERROR",err.message);
    }
}
updateModuleStatus(1, "ongoing").then((result) => {
    console.log("Rows Updated:", result);
});

async function deleteModule(module_id){
    try{
        const[result]=await db.execute(
            "delete from modules where module_id=?",[module_id]
        );
        return result.affectedRows;
    }
    catch(err){
        console.log("ERROR:",err.message);
    }
}
deleteModule(5).then((result) => {
    console.log("Rows Deleted:", result);
});
