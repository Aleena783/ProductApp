const express=require('express')
const app=express()
const port=5500
require('dotenv').config()
const cors=require('cors')
app.use(cors())

app.use(express.json())
app.use(express.urlencoded({extended:true}))


const addroute=require('./routes/addRoutes')
const userroute=require('./routes/userRoutes')
const addmodels=require('./models/addModels')
const usermodels=require('./models/userModels')
const connectDB=require('./connection')
connectDB()

app.use('/route',addroute)
app.use('/user',userroute)

app.listen(port,()=>{
    console.log(`app is listening at ${port}`)
})