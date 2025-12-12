

const mongoose = require('mongoose')

const UserSchema = new mongoose.Schema({

    name: String,

    age: Number,

    phone: Number,

    password: String,
})
const User = mongoose.model("users", UserSchema)
const PostSchema = new mongoose.Schema({





    title: String,
body: String,

    

    userId: { type: mongoose.Schema.Types.ObjectId, ref: "users" }

})

const Post = mongoose.model("posts", PostSchema)

module.exports = { User, Post }