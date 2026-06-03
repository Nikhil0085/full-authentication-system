const mongoose = require("mongoose");

const connectDb = async () => {
    try {
     
        await mongoose.connect(process.env.MONGODB_URI)
        console.log("connected to db")

    }
    catch(err){
        console.log("error connecting to db")
        console.log(err)

    }

}
module.exports = connectDb;

