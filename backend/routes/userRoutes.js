const express=require('express')
const router=express.Router();
const UserModel=require("../models/userModels");


router.use(express.json());
router.use(express.urlencoded({extended:true}));


router.post("/login",async(req,res)=>{
    try{
        const user=await UserModel.findOne({email:req.body.email});
        if(!user){
            return res.status(404).send({message:"User not found"});
        }
        if(user.password===req.body.password){
            res.status(200).send({message:"Login successfully..."})
        }
        else{
            res.status(401).send({message:"Invalid credentails..."})
                
            
        }
    }catch(err){
        console.log(err)
        res.status(500).send("server is error...")
    }
})
 module.exports=router