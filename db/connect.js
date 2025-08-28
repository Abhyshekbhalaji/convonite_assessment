
import mysql from "mysql2";

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "abhi1702",
  database: "convonite",
  waitForConnections: true,
  connectionLimit: 10, 
  queueLimit: 0
});

console.log('Connection successful');
export default pool.promise(); 