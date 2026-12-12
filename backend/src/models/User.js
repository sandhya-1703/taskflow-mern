const mongoose = require("mongoose");
const userSchema = new mongoose.Schema(
    {
        name: {
            type:String,
            required :[true,"name is required"],
            trim:true,
            minlength:2,
            maxlength:50
        },
        email: {
            type:String,
            required:[true,"email is required"],
            unique:true,
            lowercase:true,
            trim:true
        },
        password: {
            type:String,
            required:[true,"password is required"],
            minlength:6,
            select:false
        }

    },
    {
        timestamps:true

    }
);
const user = mongoose.model("User",userSchema);
module.exports = user;