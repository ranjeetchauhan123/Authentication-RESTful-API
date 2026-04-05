const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        minlength : [3, 'Name must be 3-15 chracters'],
        maxlength : [15, 'Name must be 3-15 chracters'],
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    mobile: {
        type: String,
        required: true,
        minlength : [10 ,"mobile Number must be 10-12 digits"],
        maxlength : [12 ,"mobile Number must be 10-12 digits"]
    },
    password: {
        type: String,
        // required: true,
        trim: true
    },
    is_verified: {
        type: Number,
        default: 0 // 1 varified
    },
    image: {
        type: String,
        required: true
    }
})

const userCollection = mongoose.model('users', userSchema)

module.exports = userCollection;