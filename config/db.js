const { default: mongoose } = require("mongoose")



const connectDB = async () => {

    try {

        await mongoose.connect('mongodb+srv://rashidv745_db_user:BvWY7o8fC10NWqwV@cluster0.stxryaj.mongodb.net/newDB')

        console.log('db connected successfully in cloud');

    } catch (error) {
        console.log(error)
    }

}



module.exports = { connectDB }