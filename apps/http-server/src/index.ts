import prismaClient from '@repo/db/db'
import express from 'express'

const app=express();
app.use(express.json());

app.get('/',(req,res)=>{
    res.status(200).json({
        message:"hello world"
    })
})

app.post('/signup', async(req,res)=>{
    const {username, password}=req.body;
    const user=await prismaClient.user.create({
        data:{
            username:username,
            password:password
        }
    })
    if(!user){
        res.status(400).json({
            message:'something went wrong'
        })
        res.status(400).json({
            message:"user created successfully"
        })
    }
})


app.listen(3000,()=>{
    console.log("the app is listenting to port 3000");
})