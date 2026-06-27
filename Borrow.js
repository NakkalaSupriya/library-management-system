
const mongoose=require('mongoose');
module.exports=mongoose.model('Borrow',new mongoose.Schema({
 memberId:{type:mongoose.Schema.Types.ObjectId,ref:'User'},
 bookId:{type:mongoose.Schema.Types.ObjectId,ref:'Book'},
 borrowDate:{type:Date,default:Date.now},
 returnDate:Date,
 status:{type:String,default:'borrowed'}
},{timestamps:true}));
