const { default: mongoose } = require("mongoose");




const userSchema = new mongoose.Schema({
    title: String,
    content: String,
})

const User = mongoose.model('User', userSchema);


module.exports = User;