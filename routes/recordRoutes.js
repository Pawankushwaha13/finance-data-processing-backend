
const r=require("express").Router();
const c=require("../controllers/recordController");
const auth=require("../middleware/authMiddleware");
const role=require("../middleware/roleMiddleware");

r.post("/",auth,role("admin"),c.create);
r.get("/",auth,c.getAll);
r.put("/:id",auth,role("admin"),c.update);
r.delete("/:id",auth,role("admin"),c.remove);

module.exports=r;
