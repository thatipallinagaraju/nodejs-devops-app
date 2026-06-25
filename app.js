const express=require("express")

const app=express()

app.get("/",(req,res)=>{
res.send("AWS DevOps CI/CD Project Running")
})

app.listen(3000)
