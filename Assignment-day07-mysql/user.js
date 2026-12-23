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

  async function getAllUsers() {
    try {
        const [rows] = await db.execute("SELECT * FROM users")
        return rows
    }
    catch(err) {
        console.log("ERROR:", err)
    }
}

getAllUsers() .then((users)=>{
    console.log(users);
});


async function getUserById(user_id)
{
    try{
        const[rows]=await db.execute("select * from users where user_id=?",[user_id])
        return rows[0]||null;

    }catch(err)
    {
        console.log("ERROR",err.message)
    }
}
getUserById(6).then((users)=>{
    console.log(users);
});

async function getUserByEmail(email)
{
    try{
        const[rows]=await db.execute("select * from users where email=?",[email])
        return rows[0]||null;
    }catch(err)
    {
        console.log("ERROR",err.message)
    }
}
getUserByEmail("rahul@gmail.com").then((user) => {
    console.log("User Found:", user);
});


async function createUser(name,email,password,phone,designation,role,status)
{
  try{
    const[result]=await db.execute( "INSERT INTO users (name, email, password, phone, designation, role, status) VALUES (?, ?, ?, ?, ?, ?, ?)",[name, email, password, phone, designation, role, status]);
     return result.insertId;
  }catch(err)
  {
    console.log("ERROR",err.message)
  }
}

createUser(
    "Rahul",
    "rahul@gmail.com",
    "rahul123",
    "9876543210",
    "Developer",
    "staff",
    "active"
).then((id) => {
    console.log("New User_iD:", id);
});

async function updateUser(user_id, name, phone, designation){
    try{
        const[result]=await db.execute("update users SET name=?,phone=?,designation=? where user_id=?",[name, phone, designation,user_id,])
        return result.affectedRows;
    }catch(err)
    {
        console.log("ERROR",err.message);
    }
}
updateUser(6, "Rahul Patil", "9999999999", "Senior Developer")
    .then((result) => {
        console.log("Rows Updated:", result);
    });

async function updateUserStatus(user_id, status){
    try{
        const[result]=await db.execute("update users SET status=? where user_id=?",[status,user_id])
        return result.affectedRows;
    }catch(err)
    {
         console.log("ERROR",err.message);

    }
}

updateUserStatus(6, "inactive")
    .then((result) => {
        console.log("Status Updated:", result);
    });

async function deleteUser(user_id)
{
    try{
        const[result]=await db.execute("delete from users where user_id=?",[user_id])
        return result.affectedRows;
    }catch(err)
    {
        console.log("ERROR",err.message);
    }
}

deleteUser(9).then((result) => {
    console.log("Rows Deleted:", result);
});