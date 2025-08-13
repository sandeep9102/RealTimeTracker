const express=require ("express");
const  app=express();
const http=require("http");
const socketio=require("socket.io"); 
const server=http.createServer(app);
const io=socketio(server);
const path = require("path");



//jo static files hai jaise ki html css 
//javascript inn sabko use krne k liye public folder se
app.set("view engine","ejs");     
// Serve static files from "public" folder
app.use(express.static(path.join(__dirname, "public")));

io.on("connection",function(socket){
    console.log("connected");
});
app.get('/',function(req,res){
    res.render("index");
});

server.listen(3000);
