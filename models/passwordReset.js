const mongoose = require("mongoose");

const passwordResetSchema = new mongoose.Schema({
    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'users'
    },
    token: {
        type: String,
        required: true
    }
    
})

const passwordCollection = mongoose.model('passwordRecet', passwordResetSchema)

module.exports = passwordCollection;