const multer = require('multer');
const postModel = require('../models/post.model');
const { generateCaption } = require('../services/ai.service');



module.exports.CreatePost = async(req,res) =>{
   try {
    const file = req.file;
    const {title,content} = req.body;

   console.log(file);
   console.log(title,content)
     const buffer = Buffer.from(file.buffer);
     const base64ImageFile = buffer.toString('base64');
      const caption = await generateCaption(base64ImageFile)
      res.status(200).json({caption});
    
   } catch (error) {
    res.status(500).json({message:"Server Error"});
   }
}