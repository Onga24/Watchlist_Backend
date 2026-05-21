import { prisma } from "../config/db.js";
import bcrypt from "bcryptjs";
import { generateToken } from "../utils/generateToken.js";
// register controller
const register = async( req , res )=>{
// res.json({message:"Register route"});
const {name , email , password } =  req.body;

const userExists = await prisma.user.findUnique({
  where:{email:email}
});
if(userExists){
  return res
  .status(400)
  .json({error:"User already exists"});
}
//Hash the password
const salt = await bcrypt.genSalt(10);
const hashedPassword = await bcrypt.hash(password, salt);
const token = generateToken(user.id, res);

const user = await prisma.user.create({
  data:{
    name, 
    password:hashedPassword,
    email
  },
  token,
});

res.status(201).json(
  {
    status:"success",
    data:{
      user:{
        id:user.id,
        name:name,
        email:email,
      }

      }
  });
};

// login controller
const login = async (req, res) => {
  const {email , password} = req.body;

  const user = await prisma.user.findUnique({
    where:{email:email}
  });

  if(!user){
    return res.status(401).json({error:"Invalid credentials"});
  }

  const ismatch = await bcrypt.compare(password, user.password);

  if(!ismatch)
  {
    return res.status(401).json({error: "Invalid credentials"});
  }


  //generate token (JWT) and send to client
  const token = generateToken(user.id, res);

  res.status(201).json(
  {
    status:"success",
    data:{
      user:{
        id:user.id,
        email:email,
      },
      token,

      }
  });

};

const logout = async (req, res) => {
  res.clearCookie("jwt", "",{
    httponly:true,
    expire:new Date(0)
  });
  res
  .status(200)
  .json({
    message:"Logged out successfully",
    status:"success"
  });

};
export {register , login, logout};