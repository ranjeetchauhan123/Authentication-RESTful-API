const jwt = require('jsonwebtoken')
const blacklistCollection = require("../models/blacklist")

const verifyToken = async (req, res, next) => {
    try {
        const token = req.headers["authorization"];

        if (!token) {
            return res.status(401).send({message: 'Token required', success: false });
        }

        const bearerToken = token.split(" ")[1];

        const blacklistToken = await blacklistCollection.findOne({token: bearerToken})        
        if(blacklistToken){
            return res.status(400).json({message: 'this session hase expire , please try again', success: false})
        }

        const decoded = jwt.verify(bearerToken, process.env.ACCESS_TOKEN_CODE);
        req.user = decoded;
        next();

    } catch (err) {
        console.log(err);
        return res.status(401).send({
            message: 'Invalid Token',
            success: false
        });
    }
}

module.exports= verifyToken;