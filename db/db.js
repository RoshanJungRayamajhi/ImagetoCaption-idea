const mongoose = require('mongoose');
function connectDB() {  
    mongoose.connect("mongodb+srv://test:BEtwfcizJQ6kJDMQ@cluster0.qxw1jug.mongodb.net/?appName=Cluster0").then(()=>
    {
        console.log("Database connected successfully");
    })
}

module.exports = connectDB;