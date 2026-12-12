import mysql from "mysql2/promise"

const db = await mysql.createPool({
    host: "localhost",
    user: "root",
    password: "1234",
    database: "techstore"
});

export default db;