const mongoose = require('mongoose');
const userSchema = new mongoose.Schema(
    {
        name:{
            type:String,
            required: true,
        },
        email:{
            type:String,
            required: true,
            lowercase: true,
            trim: true,
        },
        password:{
            type:String,
            required: true,
            minlenght:8
        },
        mobile:{
            type:Number,

        },
        gender:{
            type:String
        }
        
    },
    {
            timestamps:true
        }
);
const User = mongoose.model('User',userSchema);
module.exports = User;