const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());


const userRoute = require("./routes/user");

app.use("/api", userRoute);


app.get("/",(req,res)=>{
    res.send("Server Working");
});


app.listen(5000,()=>{
    console.log("Server running on port 5000");
});