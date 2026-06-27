
const router=require('express').Router();
const Book=require('../models/Book');

router.get('/',async(req,res)=>{
 res.json(await Book.find());
});

router.post('/',async(req,res)=>{
 const book=await Book.create(req.body);
 res.status(201).json(book);
});

module.exports=router;
