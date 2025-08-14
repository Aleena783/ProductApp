const express=require('express')
const router=express.Router()

const addModels=require('../models/addModels')
router.use(express.json());

router.get('/',async(req,res)=>{
    const  product=await addModels.find()
    res.json(product)
})
 router.post('/post',async(req,res)=>{
    const addproduct=new addModels(req.body)
    await addproduct.save()
    res.json(addproduct)
 })
 router.put('/edit/:id', async(req,res)=>{
    try{
    const updateproduct=await addModels.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new:true}
    )
 res.json(updateproduct)
}catch(err){
    console.log(`error`)
}
 })
 router.delete('/delete/:id',async(req,res)=>{
    await addModels.findByIdAndDelete(req.params.id)
    res.send('product deleted')
 })

 module.exports=router;