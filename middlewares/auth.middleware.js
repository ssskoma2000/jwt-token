const jwt = require('jsonwebtoken')


const    { User } = require('../models/users.model')

const checkToken    = async (req, res, next) => {

    let token =      req.headers['authorization']

    if (!token) return   res.json({ message: 'Unauthorized', statusCode: 401 })

    const SECRET_KEY =    'juda_vapshe_hechkimbilmas_otaham_maxfiy_kalit'

    try {

token = token.split(' ')[1]
const data = jwt.verify(token, SECRET_KEY)

const isExist = await User.findOne({ _id: data.id })

        if (!isExist) return res.json({ message: 'User does not exist' })
req.user
        
    = data
next()
} catch(err) {
return
 res.json({ message: 'Invalid token' })

    }
}


module.exports = { checkToken }