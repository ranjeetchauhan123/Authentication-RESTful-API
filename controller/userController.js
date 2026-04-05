const userCollection = require("../schema/userSchema")
const bcrypt = require('bcrypt')
const mailer = require('../validation/mailer/mailer')
const passwordCollection = require('../models/passwordReset')
const blacklistCollection = require("../models/blacklist")
const randomstring = require('randomstring')

const jwt = require('jsonwebtoken')


const userRegister = async (req, res) => {
    try {
        const { name, email, password, mobile } = req.body;
        const isExists = await userCollection.findOne({ email })
        if (isExists) {
            return res.send({ meaasge: 'Email is Already exist', success: false })
        }
        // hash password
        const hashPassword = await bcrypt.hash(password, 10)
        const User = new userCollection({
            name,
            email,
            password: hashPassword,
            mobile,
            image: req.file ? req.file.filename : null
        })
        const userData = await User.save();
        const msg = (`<h1>Hello  ${name} plaese </h1>
            <a href="http://localhost:3000/varify/${userData._id}">
            varify you Email</a>`)

        mailer.sendMail(email, 'MailVarification', msg)

        res.redirect('/login')
        res.send({ meaasge: 'Registerd success', success: true, data: userData })

    } catch (err) {
        res.send({ meaasge: 'Post Faild', success: false, error: err.message })
    }
}

//..........................varify Email.............................//

const mailVarification = async (req, res) => {
    try {
        const id = req.params.id;
        if (id === undefined) {
            res.render('404')
        } else {
            const userData = await userCollection.findOne({ _id: id })
            if (userData) {
                if (userData.is_verified === 1) {
                    res.send('you have already varified')
                }
                await userCollection.findByIdAndUpdate(id, { $set: { is_verified: 1 } })
                res.send({ meaasge: 'Email has been varify successfull !!', success: true })
            } else {
                res.send({ meaasge: 'varify faild', success: false, error: 'user Not Found !!' })
            }
        }
    } catch (err) {
        res.render('404')
    }
}

//forget Password
const frogetPassword = async (req, res) => {
    try {
        const { email } = req.body
        const userData = await userCollection.findOne({ email })
        if (!userData) {
            return res.send({ meaasge: 'Email dose not Exists', success: false })
        } else {
            const randomString = randomstring.generate()

            const msg = (`<h2> Hello ${userData.name} please click
                <a href="http://localhost:3000/reset-password?token=${randomString}">
                here</a> to Reset your Password</h2>`)

            const ResetPassword = new passwordCollection({
                user_id: userData._id,
                token: randomString
            })
            await ResetPassword.save()
            mailer.sendMail(userData.email, 'Reset Password', msg)
            res.send({ meaasge: 'Reset Password Link send your mail', success: true })
        }
    } catch (err) {
        console.log(err)
        res.send({ meaasge: 'Errors', success: false, error: err.message })
    }
}

// Reset Password
const resetPassword = async (req, res) => {
    try {
        if (req.query.token == undefined) {
            return res.render('404')
        } else {
            const resetData = await passwordCollection.findOne({ token: req.query.token })
            if (!resetData) {
                return res.send({ message: "Invalid tokeen", success: false })
            } else {
                res.render('resetPage', { resetData })
            }
        }
    } catch (err) {
        return res.render('404')
    }
}

//updatePassword

const updatePassword = async (req, res) => {
    try {
        const { password, c_password, user_id, token } = req.body;
        const user = await userCollection.findOne({ _id: user_id });
        if (!user) {
            // return res.render('resetPage', { message: 'Invalid or expired link', type: 'error', resetData: user });
            return res.send('Invalid or expired link')
        }

        if (!password || !c_password) {
            // return res.render('resetPage', { message: 'Both filed are require', type: 'error', resetData: user });
            return res.send('Both filed are require')
        }

        if (password !== c_password) {
            // return res.render('resetPage', { message: 'dose not match password', type: 'error', resetData: user });
            return res.send('dose not match password')
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const changeData = await userCollection.findByIdAndUpdate(user_id, { password: hashedPassword, token: null });
        // return res.render('resetPage', { message: 'password Update success !!', type: 'success', resetData: user });
        await passwordCollection.deleteMany({ user_id })
        res.redirect('/success')

    } catch (err) {
        return res.send('404 page not found !!');
    }
};

const resetSuccess = async (req, res) => {
    try {
        return res.render('success')
    } catch (err) {
        return res.send('404 page not found !!');
    }
}

//access Token
const generateToken = async (user) => {
    const token = jwt.sign(user, process.env.ACCESS_TOKEN_CODE, { expiresIn: '1h' })
    return token;
}

//reference Token
const generateRefToken = async (user) => {
    const token = jwt.sign(user, process.env.ACCESS_TOKEN_CODE, { expiresIn: '5h' })
    return token;
}

//login
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body
        const userData = await userCollection.findOne({ email: email });

        if (!userData) {
            return res.send({ message: 'Email and Password not Matched', success: false })
        }

        const matchPassword = await bcrypt.compare(password, userData.password);
        if (!matchPassword) {
            return res.send({ message: 'Invalid Password', success: false })
        }

        if (userData.is_verified == 0) {
            return res.send({ message: 'your Account is not varify', success: false })
        }
        const token = await generateToken({ user: userData })
        const refToken = await generateRefToken({ user: userData })

        return res.send({
            message: 'Login Successfully', success: true,
            data: userData, myToken: token, tokenType: 'Bearer', referenceToken: refToken
        })
    } catch (err) {
        console.log(err)
        return res.send('404 page not found !!');
    }
}

//profile
const userProfile = async (req, res) => {
    try {
        const userData = req.user.user;
        return res.send({ message: 'user Profile Data', success: true, data: userData })
    } catch (err) {
        return res.status(401).json({ success: false, msg: err.message })
    }
}

//referense Token use
const referenceToken = async (req, res) => {
    try {
        const userId = req.user.user._id;
        const userData = await userCollection.findOne({ _id: userId })

        const ReferencToken = await generateRefToken({ user: userData })
        const token = await generateToken({ user: userData })

        return res.status(200).json({
            message: 'token reference', success: true,
            refToken: ReferencToken, accessToken: token
        })
    } catch (err) {
        console.log(err)
        return res.status(400).json({ success: false, msg: err.message })
    }
}

//logout Apis with blobklisted token

const logoutUser = async (req, res) => {
    try {
        const token = req.headers["authorization"];
        const bearerToken = token.split(" ")[1];

        const blacklist = new blacklistCollection({
            token: bearerToken
        })

        await blacklist.save()
        return res.status(200).json({ success: true, msg: 'you are logout' })

    } catch (err) {
        return res.status(400).json({ success: false, msg: err.message })
    }

}


module.exports = {
    userRegister, mailVarification, frogetPassword
    , resetPassword, updatePassword, resetSuccess,
    loginUser, userProfile, referenceToken, logoutUser
}