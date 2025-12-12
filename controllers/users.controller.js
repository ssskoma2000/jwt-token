const { User, Post } = require('../models/users.model.js')
const GET_USERS = async (req, res) => {
const users = await User.find()
return res.json({ message: 'Success', data: users })
}
const POST_USER = async(req, res) => {
const {name, phone, age, password} = req.body
const newUser = await User.create({ name, phone, age, password })
await newUser.save()
return res.json({ data: newUser })
}
const UPDATE_USER = async(req, res) => {
const data = req.body
const _id = req.user.id
const updatedUser = await User.findByIdAndUpdate({_id}, data)
if(!updatedUser) return res.json({ message: "User not found" })
res.json({ message: "Successfully updated", data: await User.findById(_id) })
}
const CREATE_POST = async (req, res) => {
const { title, body } = req.body
const userId = req.user.id
const user = await User.findById(userId)
if (!user) return res.json({ message: 'User not found' })
const newPost = await Post.create({ title, body, userId })
await newPost.save()
res.json({ message: 'Post created', data: newPost })
}
module.exports = { GET_USERS, POST_USER, UPDATE_USER, CREATE_POST }