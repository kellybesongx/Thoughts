module.exports = {
  schema: "./schema.js",  // your Drizzle schema file
  out: "./drizzle",       // folder where migrations will be generated
  dialect: "mysql",       // ✅ required
    dbCredentials: {
    host: "localhost",
    user: "root",
    password: "Virginiaenu1!",
    database: "thoughts",
  },
};