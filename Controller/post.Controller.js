const multer = require('multer');
const postModel = require('../models/post.model');
const { generateCaption } = require('../services/ai.service');
const { uploadFile } = require('../services/storage.service');
const {v4:uuid} = require('uuid');



module.exports.CreatePost = async(req,res) =>{
   try {
    const file = req.file;

     const buffer = Buffer.from(file.buffer);
     const base64ImageFile = buffer.toString('base64');
     const uploadResponse = await uploadFile(base64ImageFile,`${uuid()}`);
      

       const response = await fetch(uploadResponse.url);
  const imageArrayBuffer = await response.arrayBuffer();
  const base64ImageData = Buffer.from(imageArrayBuffer).toString('base64');

      
    

      const caption = await generateCaption(base64ImageData);
      const newPost = await postModel.create({
        image:uploadResponse.url,
        caption,
        user: req.user._id
      
      });
      await newPost.save();
      res.status(200).json({message:"Post created successfully",post:newPost});
    
   } catch (error) {
    res.status(500).json({message:error.message});
   }
}