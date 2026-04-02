
const r=require("express").Router();
const c=require("../controllers/dashboardController");
const auth=require("../middleware/authMiddleware");

r.get("/summary",auth,c.summary);

module.exports=r;
