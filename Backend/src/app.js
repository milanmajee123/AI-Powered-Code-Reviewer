const express=require("express");
const aiRoutes=require("./routes/ai.route")
const cors=require("cors")


const app=express();
app.use(cors());

app.use(express.json())
app.use(express.urlencoded({extended:true}));


app.get("/test",(req,res)=>{
    res.send("test server")
    })

app.use("/ai",aiRoutes)

module.exports=app;