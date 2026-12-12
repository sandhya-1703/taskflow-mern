const mongoose = require("mongoose");
const taskSchema = new mongoose.Schema(
    {
        title:{
            type:String,
            required:[true,"title is required"],
            trim:true,
            maxlength:100
        },
        description:{
            type:String,
            trim:true,
            maxlength:500,
            default:""
        },
        status:{
            type:String,
            enum:["pending","in-progress","completed"],
            default:"pending"
        },
        priority:{
            type:String,
            enum:["low","medium","high"],
            default:"medium"
        },
        dueDate:{
            type:Date,
            default:null
        },
        createdBy:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"User",
            required:true
        }
    },
    {
        timestamps:true

    }
);
const Task = mongoose .model("Task",taskSchema);
module.exports = Task;