require("dotenv").config();
const express=require("express");
const cors=require("cors");
const db=require("./config/db");

const app=express();
app.use(cors());
app.use(express.json());

db();

app.use("/api/auth",require("./routes/authRoutes"));
app.use("/api/records",require("./routes/recordRoutes"));
app.use("/api/dashboard",require("./routes/dashboardRoutes"));


app.get("/", (req, res) => {
  res.send("Finance Backend API Running Successfully");
});


app.listen(process.env.PORT,()=>console.log("server running"));