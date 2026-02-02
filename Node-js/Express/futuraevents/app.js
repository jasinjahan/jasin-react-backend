const express = require("express");
const app = express();

app.use(express.urlencoded({extended:true}))

const userRoutes= require("./routes/userRoutes")
const eventRoutes = require ("./routes/eventRoutes")

app.use("/api/v1/user", userRoutes);

app.use("/api/v1/event",eventRoutes)

module.exports = app;