const express = require("express")
    const app=express ();


    app.get('/register' , (req ,res )=>{
        console.log("inside register");
        res.send ("user registered")
        
    })


    app.post('/products' , (req , res)=>{
        console.log("inside register");
        res.send ("user registered")
        
    })
    app.listen(4000 , ()=>{
        console.log("server is running on port 4000");
        
    });

