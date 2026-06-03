const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());

app.get("/projects",(req,res)=>{
res.json([
{
title:"Portfolio Website",
description:"Personal portfolio project"
},
{
title:"Student Management System",
description:"CRUD application"
}
]);
});

app.listen(5000,()=>{
console.log("Server Running");
});