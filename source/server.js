import express from "express"
import dotenv from "dotenv"
import mongoose from "mongoose";
import productrouter from "./Routers/productRouter.js";

dotenv.config();
const server=express();
const port=process.env.PORT;
const MONG=process.env.MONG_URL;
server.use( express.json());
server.use("/api/v1",productrouter)
server.listen(port,()=>{
console.log( `server is running on port ${port}`)
})
mongoose.connect(MONG)
.then(()=>{
console.log("server is connected sucessfully ")
})