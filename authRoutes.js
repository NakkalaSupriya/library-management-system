
const router=require('express').Router();
const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken');
const User=require('../models/User');

router.post('/register',async(req,res)=>{
 const {name,email,password}=req.body;
 const hash=await bcrypt.hash(password,10);
 const user=await User.create({name,email,password:hash,role:'member'});
 res.json(user);
});

router.post('/login',async(req,res)=>{
 const {email,password}=req.body;
 const user=await User.findOne({email});
 if(!user) return res.status(400).json({message:'Invalid credentials'});
 const ok=await bcrypt.compare(password,user.password);
 if(!ok) return res.status(400).json({message:'Invalid credentials'});
 const token=jwt.sign({id:user._id,role:user.role},process.env.JWT_SECRET);
 res.json({token});
});

module.exports=router;
