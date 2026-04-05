const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect('mongodb://localhost:27017/restfull-auth-apis')
        console.log('MongoDB Connect Successfull !!')
    } catch (err) {
        console.log('faild to connect mongoDB !!')
        console.log(err)
    }
}

module.exports= connectDB;

