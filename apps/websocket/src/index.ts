import prismaClient from '@repo/db/db'
import { WebSocketServer } from 'ws';
const wss = new WebSocketServer({ port: 8080 });

wss.on('connection',async(socket)=>{

const user=await prismaClient.user.create({
    data:{
        username:Math.random().toString(),
        password:Math.random().toString()
    }
})

    socket.on('error',()=>{
        console.log("error");
    })
    socket.on('message',()=>{

    })

    socket.send("you are connected to database and websocket")
})