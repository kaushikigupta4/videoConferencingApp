import express from "express";

const app= express();

app.get("/api/auth/signup",(req,res)=>{
    res.send("signup route");
})
app.get("/api/auth/login",(req,res)=>{
    res.send("login route");
})

app.get("/api/auth/logout",(req,res)=>{
    res.send("logout route");
})


app.listen(5001, ()=>{
    console.log("Server is running on port 5001");
})
