const express = require('express');
const router = express.Router();
const userMode = require("../models/user.model");
const { registerUser,loginUser,logoutUser } = require('../Controller/user.Controller');

router.post('/register',registerUser);
router.post('/login',loginUser);
router.post('/logout',logoutUser);


module.exports = router;