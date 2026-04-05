const path = require('path')
const multer = require('multer')

const filePath = path.resolve('public')

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        if (file.mimetype == 'image/jpg' || file.mimetype == 'image/jpeg') {
            cb(null, `${filePath}/upload`)
        } else {
            cb(null, false)
        }
    },
    filename: function (req, file, cb) {
        cb(null, file.originalname)
    }
})

// const filter = (req, file, cb) => {
//     const { name, email, password, mobile } = req.body;
//     if (!name || !email || !password || !mobile) {
//         return cb(new Error.message('All fields are required'), false);
//     }
//     cb(null, true);
// }

const upload = multer({
    storage: storage,
    limit: {
        fileSize: 1024 * 1024 * 2
    },
    // fileFilter: filter
})

module.exports = upload;