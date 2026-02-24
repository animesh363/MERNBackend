import userModel from "../models/userModel.js";
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"

const addUser = async (req, res) => {
    const body = req.body;
    const hassedPassword = await bcrypt.hash(body.password, 10);
    body.password = hassedPassword;
    const result = await userModel.create(req.body);
    res.json(result);
};
const showUsers = async(req, res) =>{
    const result = await userModel.find()
    res.json(result);
};
const deleteUser = async(req, res) =>{
    const id= req.params.id;
    const result = await userModel.findByIdAndDelete(id);
    res.json(result);
};

const login = async (req, res) =>{
    const {email, password} = req.body
    const found = await  userModel.findOne({email})

    if(found){
        const chkPassword = await bcrypt.compare(paassword,found.password)
        if(chkPassword){
            const obj = {
            name: found.name,
            email: found.email,
            role: found.role,
        }
            const token = jwt.sign(obj, SECRET, {expiresIn:"1d"})
            res.status(200).json({message:"Login Success"})
        }        else{
            res.status(404).json({message:"Invalid Password"})
        }

    }


}


export {addUser,  showUsers, deleteUser, login}