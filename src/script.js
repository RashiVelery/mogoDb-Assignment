// Import Express ---
const express = require('express');
// Connecting the DB ---
const { connectDB } = require('../config/db');
const { userRouter } = require('../routes/userRoute');


const app = express();
app.use(express.json());

connectDB()

app.use('/api/v1/user',userRouter)

// Port & Localhost ---

port = 3003;

app.listen(port,()=>{
    console.log(`the server is running on  http://localhost:${port}`)
})