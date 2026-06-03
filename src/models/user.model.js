const mongoose= require("mongoose")

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "name is required to register"],
        unique: [true, "name is already register plz enter a different name"]
        

    },
    email: {
        type: String,
        required: [true, "email is required to register"],
          trim: true,
    lowercase: true,
    match: [
      /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
      "Please fill a valid email address",
      ],
    unique:[true,"email already exists"]
        
    },
    password: {
        type: String,
        required: [true, "password is required"],
      minlength: [6, "password should be of 6 letters"],

    }

})