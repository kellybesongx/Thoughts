// const express = require("express");
import express from 'express';
const app = express();

app.use(express.json());

// const { emitEvent } = require("./analytics/analytics.js");

// const { db } = require("../db.js");
// import {db} from '../db.js'
// const { notes } = require("../schema");
// import {notes} from '../schema.js'
// const noteRoutes = require("./routes/note.route.js")
import noteRoutes from './routes/note.route.js'


app.get("/api/health", (req, res) => res.status(200).json({ status: "ok" }));

// app.get("/notes", async (req, res) => {
//   const data = await db.select().from(notes);
//   res.status(200).json(data);
// });


app.use("/notes", noteRoutes);


app.listen(3000, () => console.log("Backend running on port 3000"));
// module.exports = app;
export default app;
