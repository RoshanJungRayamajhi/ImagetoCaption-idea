const jwt = require("jsonwebtoken");
const userModel = require("../models/user.model")
const bcrypt = require("bcrypt")



module.exports.registerUser = async (req,res)=>{
    try{
        const { name, email, password } = req.body; 
        // Simple validation
        if (!name || !email || !password) {
            return res.status(400).json({ message: 'Please enter all fields' });
        }   
        // Check for existing user
        const existingUser = await userModel.findOne({email });
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }
         const salt = await bcrypt.genSalt(10);
         const hashedPassword = await bcrypt.hash(password, salt);  


        // Create new user
        const newUser = await userModel.create({
            name,
            email,
            password: hashedPassword
        });

        await newUser.save();
        
        const token = jwt.sign({id:newUser._id},process.env.JWT_SECRET)
        res.cookie("token",token)
        
        res.status(201).json({ message: 'User registered successfully' });
    }
    catch(err){
        res.status(500).json({message:err.message})
    }
}

module.exports.loginUser = async (req,res)=>{
    try{
        const { email, password } = req.body;       
        // Simple validation
        if (!email || !password) {
            return res.status(400).json({ message: 'Please enter all fields' });
        }   
        // Check for existing user
        const user = await userModel.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: 'User does not exist' });
        }   
        // Validate password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }
           const token = jwt.sign({id:user._id},process.env.JWT_SECRET)
        res.cookie("token",token)

        res.status(200).json({ message: 'Login successful', user });
    }
    catch(err){
        res.status(500).json({message:"Server Error"})
    }
}

module.exports.logoutUser = async (req,res)=>{
    try{
        res.clearCookie("token")
        res.status(200).json({message:"Logout Successfully"})

    }
    catch(err){
       res.status(500).json({message:"Server Error"})
    }  
} 