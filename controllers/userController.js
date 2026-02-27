import userModel from "../models/userModel.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

const addUser = async (req, res) => {
  const body = req.body;
  const hashPassword = await bcrypt.hash(body.password, 10);
  body.password = hashPassword;
  const result = await userModel.create(body);

  res.status(201).json({
    message: "User registered successfully",
    user: {
      id: result._id,
      name: result.name,
      email: result.email,
      role: result.role,
    },
  });
};

const showUsers = async (req, res) => {
  const result = await userModel.find().select("-password");
  res.json(result);
};

const deleteUser = async (req, res) => {
  const id = req.params.id;
  const result = await userModel.findByIdAndDelete(id);
  res.json({ message: "User deleted successfully", user: result });
};

const login = async (req, res) => {
  const SECRET = process.env.JWT_SECRET; // ← moved here ✅
  const { email, password } = req.body;
  const found = await userModel.findOne({ email });
  if (found) {
    const chkPassword = await bcrypt.compare(password, found.password);
    if (chkPassword) {
      const obj = {
        name: found.name,
        email: found.email,
        role: found.role,
      };
      const token = jwt.sign(obj, SECRET, { expiresIn: "1h" });
      res.status(200).json({ message: "Success", token });
    } else {
      res.status(401).json({ message: "Invalid Password" });
    }
  } else {
    res.status(401).json({ message: "User not found" });
  }
};

export { addUser, showUsers, deleteUser, login };