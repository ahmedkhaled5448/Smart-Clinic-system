const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    
    id : {
        type: Number,
        required: true
    },

    name:{
        type: String,
        required: true,
        trim: true,
    },
    email:{
        type: String,
        required: true,
        unique: true,
    },
    password:{
        type: String,
        required: true,
        minlength: 6,
    },
    role:{
        enum: ["admin","doctor","patient"]
    },
},{ timestamps: true });
