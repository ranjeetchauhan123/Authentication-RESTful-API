const mongoose = require('mongoose')

const blacklistSchema = new mongoose.Schema({
    token: {
        type: String,
        required: true
    }
}, {tamstamp : true})
const blacklistCollection = mongoose.model('blacklist', blacklistSchema)

module.exports=blacklistCollection ;

