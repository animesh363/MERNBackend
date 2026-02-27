import dotenv from "dotenv";
dotenv.config();

console.log("JWT:", process.env.JWT_SECRET);
console.log("MONGO:", process.env.MONGO_URI);
console.log("PORT:", process.env.PORT);

import express from "express";
import dbConnect from "./config/db.js";
import userRouter from "./routes/userRoute.js";

const app = express();

app.use(express.json());
app.use("/api/users", userRouter);

const startServer = async () => {
  await dbConnect();
  app.listen(process.env.PORT, () => console.log(`Server started on port ${process.env.PORT} ✅`));
};

startServer();