const express=require("express");
const app=express();
const PORT=3000;
app.get('/',(req,res)=>{
res.send("Hello! This is from docker!");


});
app.listen(PORT,()=>{
    console.log("app is listening on port 3000");
});