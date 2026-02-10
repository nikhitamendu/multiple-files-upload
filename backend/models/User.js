const mongoose=require("mongoose")

const UserSchema=new mongoose.Schema({
    name:String,
    email:{
        type:String,
        unique:true
    },
    password:String,
    profilePicId:{
        type:mongoose.Schema.Types.ObjectId    //mongo db ,lo e format lo untadi so we take it like this
    },
    resumeId:{
        type:mongoose.Schema.Types.ObjectId
    }
})
module.exports=mongoose.model("User",UserSchema)