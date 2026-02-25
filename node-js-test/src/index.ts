import express from "express";
import { Request,Response } from "express";

const app = express();
const PORT = 3011;

app.use(express.json())

app.get("/" , (req : Request,res : Response)=>{
    
    console.log(`Hello console`)
    res.send("Hello World")
})

app.listen(PORT , ()=>{
    console.log(`Server is running on PORT ${PORT}` ,)
})