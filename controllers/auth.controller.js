const { User } = require('../models/users.model.js')


const jwt = require('jsonwebtoken')

const SECRET_KEY = 'juda_vapshe_hechkimbilmas_otaham_maxfiy_kalit'

const REGISTER = async (req, res) => {

    const {name, phone, age, password} = req.body
const exists = await User.findOne({ phone })

if (exists) return res.json({ message: 'Phone already registered' })


    const newUser = await User.create({ name, phone, age, password })

    await newUser.save()
return res.json({ message: 'Successfully registered', data: newUser })

}

const LOGIN = async (req, res) => {


    const { phone, password } = req.body

    let foundUser = await User.findOne({ phone })
if (!foundUser) return res.json({ message: 'User not found' })


    if  (password !== foundUser.password) return res.json({ message: 'Wrong password' })
const payload = { id: foundUser._id, phone: foundUser.phone, name: foundUser.name }

    const token = jwt.sign(payload, SECRET_KEY)
   
    res.json({ message: 'Successfully logged in', token })


}

const   DELETE_USER = async   (req, res) => {
const   _id = req.user.id


    const deleted   = await User.findByIdAndDelete(_id)

    if (!deleted)   return res.json({ message: 'User not found' })
res.json({ message: 'User deleted successfully' })

}

module.exports   =    { REGISTER, LOGIN, DELETE_USER }



