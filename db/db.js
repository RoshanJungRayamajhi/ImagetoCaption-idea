const mongoose = require('mongoose');
function connectDB() {  
   try {
     mongoose.connect("mongodb+srv://test:BEtwfcizJQ6kJDMQ@cluster0.qxw1jug.mongodb.net/?appName=Cluster0").then(()=>
    {
        console.log("Database connected successfully");
    })
    
   } catch (error) {
    res.status(500).json({message:error.message});
   }
}

module.exports = connectDB;