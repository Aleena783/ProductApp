 const mongoose=require('mongoose')
 const addSchema=new mongoose.Schema({
    productTitle:String,
    productDescription:String,
    status:String,
    imageUrl:String
 })
module.exports=mongoose.model('products',addSchema)




























