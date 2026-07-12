const express = require("express");
const Mongodb = require("./config/db");
const doctor = require("./routes/doctorRoute")

const app = express();

Mongodb();
app.use(express.json());

app.use("/", doctor);












app.listen(9000,()=>{
    console.log("Sercer is running")
})


 
