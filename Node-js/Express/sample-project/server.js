
const express = require("express")
const app= express();

app.get('/register' , (req,res)=>{
    console.log("Inside register");
    res.send("User registered")
    
})


app.post('/products' , (req,res)=>{
    console.log("Inside register");
    res.send("User registered")
    
})
app.listen(4000 , ()=>{
    console.log("Server is running ono port 4000");
    
});
