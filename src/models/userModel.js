import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
    clerkId : {
        type: String,
        required : true,
        unique : true,

    },
    name:{
        type: String,
        required : true,
        trim : true
    },

    email : {
        type : String,
        required : true,
        unique : true,
        trim : true,
        lowercase : true,
    },
    googleId : {
        type : String,
        required : true,
        unique : true,
    },
    avatar : {
        type : String,
        default : ""
    },
  
},
  {
        timestamps : true,
    }
);

const User = mongoose.model('User', UserSchema);

export default User;