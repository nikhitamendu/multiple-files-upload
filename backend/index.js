const express=require("express")
const mongoose=require("mongoose")
const cors=require("cors")
const{GridFSBucket}=require("mongodb")   //gfs mongodb package lo untadi
const authRoutes=require("./routes/auth.js")
require("dotenv").config()


const app=express()
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({
    extended:true
}))

mongoose.coonect(process.env.MONGODB_URL)
.then(()=>console.log("DB connected successfully"))
.catch((err)=>console.log(err))

const conn = mongoose.connection    //conn ane variable ki mongoose. connection ni assign chestunnam ante mongodb lo unn database ki connect chestadi connection ane ,method
let bucket

conn.once("open",()=>{
    bucket=new GridFSBucket(conn.db,{bucketName:"uploads"})    //
    console.log("grid file storage bucket created successfully")
})
//make bucket global
app.locals.bucket=bucket   //ekadina kaani use chesko buckjet ni

app.use("/",authRoutes)

app.listen(process.env.PORT,()=>console.log("server started successfully"))