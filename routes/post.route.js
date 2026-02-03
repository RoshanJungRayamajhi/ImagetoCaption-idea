const express = require('express');
const jwt = require('jsonwebtoken');
const multer = require('multer');
const userModel = require('../models/user.model');
const { authenticate } = require('../middleware/auth.middleware');
const { CreatePost } = require('../Controller/post.Controller');
const router = express.Router();

const storage = multer.memoryStorage()
const upload = multer({storage:storage});


router.post("/",authenticate,upload.single('image'),CreatePost);

module.exports = router;