const express=require("express");
const mongoose=require("mongoose");
const cors=require("cors");

const app=express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/mini-project")
.then(()=>console.log("mongodb connected"));

app.use("/api/posts",require("./routes/PostRoutes"));


app.listen(5000,() => console.log("Server running on port 5000"));