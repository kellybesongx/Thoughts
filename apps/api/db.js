const mysql = require("mysql2/promise");
const { drizzle } = require("drizzle-orm/mysql2");

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "Virginiaenu1!",
  database: "thoughts",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

const db = drizzle(pool);

module.exports = { db };