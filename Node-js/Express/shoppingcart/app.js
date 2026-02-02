const express = require("express");
const app = express();

app.use(express.urlencoded({extended:true}))


const userRoutes = require("./routes/userRoutes");
const productRoutes = require ("./routes/productRoutes")

app.use('/api/v1/user',userRoutes);

app.use('/api/v1/product',productRoutes)


module.exports = app;