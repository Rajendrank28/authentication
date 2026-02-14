const mongoose=require('mongoose')


const userSchema=new mongoose.Schema({
    username:{
        type:String,
        unique:true,
        trim: true
    },
    email:{
        type:String,
        unique : true,
        trim:true
    },
    password:{
        type:String,
        trim:true
    }

})


const userModel=mongoose.model('user',userSchema)

module.exports=userModel;