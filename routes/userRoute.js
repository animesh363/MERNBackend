import {addUser, showUsers, deleteUser} from "../controllers/userController.js";
import {authentication, authorize} from "../middleware/auth.js";

import express from "express"
const userRouter = express.Router()

userRouter.get("/",Authenticate, authorize("admin")  ,showUsers)
userRouter.post("/login",login)
userRouter.post("/signup",addUser)
userRouter.delete("/:id",deleteUser)


export default userRouter